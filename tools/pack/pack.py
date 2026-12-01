#!/usr/bin/env python3
# SPDX-License-Identifier: MPL-2.0
# SPDX-FileCopyrightText: 2026 AhaOrbis contributors
"""Build, sign and verify AhaOrbis lesson packs (ADR 0011).

A pack is a ZIP with fixed timestamps (so the same input gives the same bytes), a `manifest.json`
listing every file with its SHA-256, and detached Ed25519 signatures over the manifest bytes in
`signatures/<keyid>.sig`. Verification is offline and needs only the trusted-keys file.

    pack.py keygen NAME [--out DIR]
    pack.py build SRC_DIR OUT.zip --id ID --version V --key KEYFILE [--key KEYFILE ...]
    pack.py cosign PACK.zip --key KEYFILE
    pack.py verify PACK.zip --trusted governance/trusted-keys.json [--threshold K]
    pack.py --selftest

Verification fails closed: any unexpected, missing, altered, oversized or unsafe entry, or fewer than
K valid signatures from distinct, trusted, non-revoked, non-expired keys, is an error.
"""
from __future__ import annotations
import argparse, base64, datetime, hashlib, json, os, shutil, stat, sys, tempfile, zipfile
from pathlib import Path
from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey, Ed25519PublicKey
from cryptography.hazmat.primitives import serialization

FORMAT = "ahaorbis/pack@0.1"
ALLOWED_EXT = {".yaml", ".json", ".md", ".txt", ".svg", ".png", ".jpg", ".jpeg", ".webp", ".mp3", ".ogg", ".vtt"}
MAX_FILES, MAX_FILE, MAX_TOTAL, MAX_MANIFEST = 5000, 20 * 2**20, 100 * 2**20, 2 * 2**20
FIXED_TIME = (1980, 1, 1, 0, 0, 0)


class PackError(Exception):
    pass


def keyid(pub_raw: bytes) -> str:
    return hashlib.sha256(pub_raw).hexdigest()[:16]


def b64(b: bytes) -> str:
    return base64.b64encode(b).decode("ascii")


def safe_name(n: str) -> bool:
    if not n or n.startswith("/") or "\\" in n or "\x00" in n or n != n.strip():
        return False
    parts = n.split("/")
    return all(p not in ("", ".", "..") for p in parts)


def canonical(obj) -> bytes:
    return json.dumps(obj, sort_keys=True, separators=(",", ":"), ensure_ascii=False).encode("utf-8")


def load_private(path: Path) -> Ed25519PrivateKey:
    return Ed25519PrivateKey.from_private_bytes(base64.b64decode(path.read_text().strip()))


def pub_raw(priv: Ed25519PrivateKey) -> bytes:
    return priv.public_key().public_bytes(serialization.Encoding.Raw, serialization.PublicFormat.Raw)


def collect(src: Path) -> dict[str, bytes]:
    files: dict[str, bytes] = {}
    total = 0
    for p in sorted(src.rglob("*")):
        if p.is_symlink():
            raise PackError(f"symlink not allowed: {p}")
        if not p.is_file():
            continue
        rel = p.relative_to(src).as_posix()
        if any(part.startswith(".") for part in rel.split("/")):
            raise PackError(f"hidden file not allowed: {rel}")
        if p.suffix.lower() not in ALLOWED_EXT:
            raise PackError(f"file type not allowed: {rel}")
        data = p.read_bytes()
        if len(data) > MAX_FILE:
            raise PackError(f"file too large: {rel}")
        total += len(data)
        files[rel] = data
    if not files or len(files) > MAX_FILES or total > MAX_TOTAL:
        raise PackError("pack is empty or exceeds size limits")
    if len({n.casefold() for n in files}) != len(files):
        raise PackError("two files differ only by letter case")
    return files


def make_manifest(files: dict[str, bytes], pack_id: str, version: str) -> bytes:
    return canonical({
        "format": FORMAT, "id": pack_id, "version": version,
        "files": [{"path": n, "sha256": hashlib.sha256(d).hexdigest(), "size": len(d)} for n, d in sorted(files.items())],
    })


def write_zip(out: Path, manifest: bytes, files: dict[str, bytes], sigs: dict[str, bytes]):
    with zipfile.ZipFile(out, "w", zipfile.ZIP_STORED) as z:
        def add(name, data):
            zi = zipfile.ZipInfo(name, FIXED_TIME); zi.create_system = 3; zi.external_attr = 0o100644 << 16
            z.writestr(zi, data)
        add("manifest.json", manifest)
        for n, d in sorted(files.items()):
            add("files/" + n, d)
        for kid, s in sorted(sigs.items()):
            add(f"signatures/{kid}.sig", s)


def read_zip(path: Path):
    files, sigs, manifest = {}, {}, None
    with zipfile.ZipFile(path) as z:
        infos = z.infolist()
        if len(infos) > MAX_FILES + 100:
            raise PackError("too many entries")
        seen, total = set(), 0
        for zi in infos:
            n = zi.filename
            if n in seen:
                raise PackError(f"duplicate entry: {n}")
            seen.add(n)
            if zi.is_dir():
                continue
            if not safe_name(n):
                raise PackError(f"unsafe entry name: {n!r}")
            if stat.S_ISLNK(zi.external_attr >> 16):
                raise PackError(f"symlink entry: {n}")
            if zi.file_size > MAX_FILE:
                raise PackError(f"entry too large: {n}")
            total += zi.file_size
            if total > MAX_TOTAL:
                raise PackError("pack exceeds total size limit")
            data = z.read(n)
            if n == "manifest.json":
                if len(data) > MAX_MANIFEST:
                    raise PackError("manifest too large")
                manifest = data
            elif n.startswith("files/"):
                files[n[6:]] = data
            elif n.startswith("signatures/") and n.endswith(".sig") and n.count("/") == 1:
                sigs[n[11:-4]] = data
            else:
                raise PackError(f"unexpected entry: {n}")
    if manifest is None:
        raise PackError("no manifest.json")
    return manifest, files, sigs


def check_integrity(manifest_b: bytes, files: dict) -> dict:
    """Manifest is canonical JSON and describes exactly `files` (names, sizes, SHA-256). Returns the manifest."""
    try:
        m = json.loads(manifest_b)
    except ValueError as e:
        raise PackError(f"manifest is not JSON: {e}")
    if canonical(m) != manifest_b:
        raise PackError("manifest is not in canonical form")
    if not isinstance(m, dict) or m.get("format") != FORMAT or not isinstance(m.get("files"), list) or set(m) != {"format", "id", "version", "files"}:
        raise PackError("manifest has wrong format or fields")
    listed = {}
    for f in m["files"]:
        if not isinstance(f, dict) or set(f) != {"path", "sha256", "size"} or not isinstance(f["path"], str) \
                or not safe_name(f["path"]) or f["path"] in listed:
            raise PackError(f"bad manifest entry: {f!r}")
        listed[f["path"]] = f
    folded = [n.casefold() for n in listed]
    if len(set(folded)) != len(folded):
        raise PackError("two entries differ only by letter case (they would overwrite each other on some systems)")
    if set(listed) != set(files):
        raise PackError(f"files differ from manifest: extra={sorted(set(files)-set(listed))} missing={sorted(set(listed)-set(files))}")
    for n, f in listed.items():
        d = files[n]
        if len(d) != f["size"] or hashlib.sha256(d).hexdigest() != f["sha256"]:
            raise PackError(f"hash mismatch: {n}")
    return m


def verify(path: Path, trusted: dict, threshold: int | None = None, today: datetime.date | None = None) -> dict:
    manifest_b, files, sigs = read_zip(path)
    m = check_integrity(manifest_b, files)
    # a caller may RAISE the threshold the trusted-keys file demands, never lower it
    need = max(int(trusted.get("threshold", 0)), threshold or 0)
    if need < 1:
        raise PackError("threshold must be at least 1 (trusted-keys.json has none)")
    today = today or datetime.datetime.now(datetime.timezone.utc).date()
    good = set()
    keys = {k["keyid"]: k for k in trusted.get("keys", [])}
    for kid, sig in sigs.items():
        k = keys.get(kid)
        if not k or k.get("revoked"):
            continue
        if k.get("not_after") and datetime.date.fromisoformat(k["not_after"]) < today:
            continue
        raw = base64.b64decode(k["public"])
        if keyid(raw) != kid:
            raise PackError(f"trusted key {kid} does not match its id")
        try:
            Ed25519PublicKey.from_public_bytes(raw).verify(sig, manifest_b)
            good.add(kid)
        except InvalidSignature:
            continue
    if len(good) < need:
        raise PackError(f"{len(good)} valid trusted signature(s), {need} required")
    return {"id": m["id"], "version": m["version"], "files": len(files), "signers": sorted(good)}


def cmd_keygen(a):
    out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
    k = Ed25519PrivateKey.generate()
    raw = k.private_bytes(serialization.Encoding.Raw, serialization.PrivateFormat.Raw, serialization.NoEncryption())
    pr = out / f"{a.name}.key"
    fd = os.open(pr, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600)
    with os.fdopen(fd, "w") as fh:
        fh.write(b64(raw) + "\n")
    pub = pub_raw(k)
    entry = {"keyid": keyid(pub), "name": a.name, "public": b64(pub)}
    (out / f"{a.name}.pub.json").write_text(json.dumps(entry, indent=2) + "\n")
    print(f"private key: {pr} (keep OFFLINE, never commit)\npublic entry for trusted-keys.json: {out / (a.name + '.pub.json')}")


def cmd_build(a):
    files = collect(Path(a.src))
    manifest = make_manifest(files, a.id, a.version)
    sigs = {}
    for kf in a.key:
        k = load_private(Path(kf)); sigs[keyid(pub_raw(k))] = k.sign(manifest)
    write_zip(Path(a.out), manifest, files, sigs)
    print(f"built {a.out}: {len(files)} files, {len(sigs)} signature(s)")


def cmd_cosign(a):
    p = Path(a.pack); manifest, files, sigs = read_zip(p)
    check_integrity(manifest, files)  # never sign a manifest that does not describe the files in the pack
    k = load_private(Path(a.key)); sigs[keyid(pub_raw(k))] = k.sign(manifest)
    tmp = p.with_name(p.name + ".tmp")
    write_zip(tmp, manifest, files, sigs)
    os.replace(tmp, p)
    print(f"added signature {keyid(pub_raw(k))}; now {len(sigs)}")


def cmd_verify(a):
    trusted = json.loads(Path(a.trusted).read_text())
    r = verify(Path(a.pack), trusted, a.threshold)
    print(f"OK {r['id']} {r['version']}: {r['files']} files, signers {', '.join(r['signers'])}")


def selftest() -> int:
    bad = 0
    def check(name, fn, expect_fail):
        nonlocal bad
        try:
            fn(); failed = False; msg = ""
        except PackError as e:
            failed = True; msg = str(e)
        ok = failed == expect_fail
        print(f"{'ok  ' if ok else 'FAIL'} {name}" + (f" ({msg})" if failed else ""))
        bad += 0 if ok else 1
    with tempfile.TemporaryDirectory() as d:
        d = Path(d); src = d / "src"; (src / "ro").mkdir(parents=True)
        (src / "ro" / "a.yaml").write_text("x: 1\n"); (src / "b.md").write_text("hello\n")
        ks = []
        for n in ("k1", "k2", "k3"):
            k = Ed25519PrivateKey.generate(); raw = pub_raw(k); ks.append((k, raw))
            (d / f"{n}.key").write_text(b64(k.private_bytes(serialization.Encoding.Raw, serialization.PrivateFormat.Raw, serialization.NoEncryption())))
        trusted = {"threshold": 2, "keys": [{"keyid": keyid(r), "public": b64(r)} for _, r in ks[:2]]}
        pack = d / "p.zip"
        cmd_build(argparse.Namespace(src=str(src), out=str(pack), id="ro-mat-ix", version="0.1.0", key=[str(d / "k1.key"), str(d / "k2.key")]))
        pack2 = d / "p2.zip"
        cmd_build(argparse.Namespace(src=str(src), out=str(pack2), id="ro-mat-ix", version="0.1.0", key=[str(d / "k1.key"), str(d / "k2.key")]))
        check("reproducible build (same bytes)", lambda: (_ for _ in ()).throw(PackError("differs")) if pack.read_bytes() != pack2.read_bytes() else None, False)
        check("valid pack, 2 of 2", lambda: verify(pack, trusted), False)
        def mutate(name, fn):
            m, f, s = read_zip(pack); m2, f2, s2 = fn(m, dict(f), dict(s)); out = d / (name + ".zip"); write_zip(out, m2, f2, s2); return out
        t = mutate("tamper", lambda m, f, s: (m, {**f, "b.md": b"HACKED\n"}, s))
        tampered = t
        t_one = mutate("one-key", lambda m, f, s: (m, f, {k: v for k, v in list(s.items())[:1]}))
        check("altered file", lambda: verify(t, trusted), True)
        t = mutate("extra", lambda m, f, s: (m, {**f, "evil.yaml": b"a: 1\n"}, s))
        check("extra file not in manifest", lambda: verify(t, trusted), True)
        t = mutate("missing", lambda m, f, s: (m, {k: v for k, v in f.items() if k != "b.md"}, s))
        check("file missing", lambda: verify(t, trusted), True)
        t = mutate("one-sig", lambda m, f, s: (m, f, {k: v for k, v in list(s.items())[:1]}))
        check("only 1 of 2 required signatures", lambda: verify(t, trusted), True)
        t = mutate("dup", lambda m, f, s: (m, f, {list(s)[0]: list(s.values())[0]}))
        check("same key twice does not count twice", lambda: verify(t, trusted), True)
        t = mutate("badsig", lambda m, f, s: (m, f, {k: b"\x00" * 64 for k in s}))
        check("garbage signatures", lambda: verify(t, trusted), True)
        check("untrusted signer", lambda: verify(pack, {"threshold": 2, "keys": [{"keyid": keyid(ks[2][1]), "public": b64(ks[2][1])}]}), True)
        rev = {"threshold": 2, "keys": [dict(k, revoked=True) if i == 0 else k for i, k in enumerate(trusted["keys"])]}
        check("revoked key", lambda: verify(pack, rev), True)
        exp = {"threshold": 2, "keys": [dict(k, not_after="2020-01-01") if i == 0 else k for i, k in enumerate(trusted["keys"])]}
        check("expired key", lambda: verify(pack, exp), True)
        check("threshold 0 refused", lambda: verify(pack, {"threshold": 0, "keys": trusted["keys"]}), True)
        check("caller cannot lower the threshold", lambda: verify(t_one, trusted, threshold=1), True)
        check("caller can raise the threshold", lambda: verify(pack, trusted, threshold=3), True)
        src2 = d / "src2"; src2.mkdir(); (src2 / "A.md").write_text("1"); (src2 / "a.md").write_text("2")
        check("files differing only by case refused at build", lambda: collect(src2), True)
        mf = make_manifest({"A.md": b"1", "a.md": b"2"}, "x", "1")
        check("entries differing only by case refused at verify", lambda: check_integrity(mf, {"A.md": b"1", "a.md": b"2"}), True)
        bad_m = d / "badm.zip"; write_zip(bad_m, b'{"format": "ahaorbis/pack@0.1"}', {}, {})
        check("non-canonical manifest", lambda: verify(bad_m, trusted), True)
        check("cosign refuses a pack whose files do not match", lambda: (shutil.copy(tampered, d / "c.zip"), cmd_cosign(argparse.Namespace(pack=str(d / "c.zip"), key=str(d / "k3.key")))), True)
        # unsafe names written by hand
        for nm in ("files/../x.yaml", "/abs.yaml", "files\\x.yaml"):
            evil = d / "evil.zip"
            with zipfile.ZipFile(evil, "w") as z:
                z.writestr("manifest.json", b"{}"); z.writestr(nm, b"x")
            check(f"unsafe entry name {nm!r}", lambda: verify(evil, trusted), True)
        evil = d / "link.zip"
        with zipfile.ZipFile(evil, "w") as z:
            zi = zipfile.ZipInfo("files/l.yaml"); zi.external_attr = (stat.S_IFLNK | 0o777) << 16; z.writestr(zi, "/etc/passwd")
            z.writestr("manifest.json", b"{}")
        check("symlink entry", lambda: verify(evil, trusted), True)
        (src / "x.exe").write_bytes(b"MZ")
        check("disallowed file type at build", lambda: collect(src), True)
    print("selftest: " + ("ALL OK" if not bad else f"{bad} FAILED"))
    return 1 if bad else 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--selftest", action="store_true")
    sp = ap.add_subparsers(dest="cmd")
    g = sp.add_parser("keygen"); g.add_argument("name"); g.add_argument("--out", default="."); g.set_defaults(f=cmd_keygen)
    b = sp.add_parser("build"); b.add_argument("src"); b.add_argument("out"); b.add_argument("--id", required=True)
    b.add_argument("--version", required=True); b.add_argument("--key", action="append", required=True); b.set_defaults(f=cmd_build)
    c = sp.add_parser("cosign"); c.add_argument("pack"); c.add_argument("--key", required=True); c.set_defaults(f=cmd_cosign)
    v = sp.add_parser("verify"); v.add_argument("pack"); v.add_argument("--trusted", required=True)
    v.add_argument("--threshold", type=int); v.set_defaults(f=cmd_verify)
    a = ap.parse_args()
    if a.selftest:
        sys.exit(selftest())
    if not getattr(a, "f", None):
        ap.print_help(); sys.exit(2)
    try:
        a.f(a)
    except (PackError, zipfile.BadZipFile, OSError, ValueError) as e:
        print(f"ERROR: {e}", file=sys.stderr); sys.exit(1)


if __name__ == "__main__":
    main()
