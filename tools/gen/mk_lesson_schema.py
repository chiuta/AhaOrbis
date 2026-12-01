# SPDX-License-Identifier: MPL-2.0
# SPDX-FileCopyrightText: 2026 AhaOrbis contributors
import json, pathlib
CS = {"type":"string","pattern":r"^([IVX]+\.)?CS\.[0-9]+(\.[0-9]+)+$"}
ID = {"type":"string","pattern":r"^[a-z0-9]+(-[a-z0-9]+)*$"}
item = {"type":"object","required":["id","text"],"additionalProperties":False,
        "properties":{"id":ID,"text":{"type":"string","minLength":1,"maxLength":400}}}
def arr(i,mn=1,mx=None):
    d = {"type":"array","items":i,"minItems":mn}
    if mx: d["maxItems"] = mx  # generous caps: a bounded document means bounded work for every consumer
    return d
types = ["explain","numeric","expression","choice","reorder","match","categorize","fill","text",
         "select-text","hotspot","manipulate","plot","code","reflect"]
widget = {"type":"string","pattern":r"^[a-z]+(\.[a-z0-9-]+)+$","description":"Registered widget id (spec 05 §5.6)."}
def need(t, *req, answer=None):
    then = {"required": list(req)}
    if answer: then["properties"] = {"answer": answer}
    return {"if":{"properties":{"type":{"const":t}},"required":["type"]},"then":then}
obj = lambda req, props: {"type":"object","required":req,"additionalProperties":False,"properties":props}
step_props = {
 "id":{"type":"string","pattern":r"^s[0-9]+$"},
 "type":{"enum":types},
 "phase":{"enum":["hook","discover","formalize","transfer","review"]},
 "prompt":{"type":"string","minLength":1,"maxLength":2000,"description":"Markdown subset + KaTeX. No raw HTML."},
 "serves":{"type":"array","items":CS,"uniqueItems":True},
 "difficulty":{"type":"integer","minimum":1,"maximum":5},
 "hints":{"type":"array","items":{"type":"string","minLength":1,"maxLength":400},"maxItems":3},
 "on_correct":{"type":"string","maxLength":600},
 "on_wrong":{"type":"array","items":{"$ref":"#/$defs/wrong"},"maxItems":20},
 "alt_text":{"type":"string","minLength":1,"maxLength":600},
 "media":{"type":"array","items":{"$ref":"#/$defs/media"},"maxItems":12},
 "review_card":{"type":"boolean"},
 "verify":{"$ref":"#/$defs/verify"},
 "answer":{"type":"object"},
 "options":arr({"type":"object","required":["id","text"],"additionalProperties":False,"properties":{
     "id":ID,"text":{"type":"string","minLength":1,"maxLength":400},"misconception":ID,"feedback":{"type":"string","maxLength":600}}},2,12),
 "select":{"enum":["single","multiple"]},
 "items":arr(item,2,20),"left":arr(item,2,20),"right":arr(item,2,20),"categories":arr(item,2,20),
 "text":{"type":"string","maxLength":2000},
 "blanks":arr(obj(["id"],{"id":ID}),1,20),
 "tokens":arr(item,2,300),
 "image":ID,
 "regions":arr(obj(["id","label","shape","coords"],{"id":ID,"label":{"type":"string","minLength":1},
     "shape":{"enum":["rect","circle","poly"]},"coords":{"type":"array","items":{"type":"number"},"minItems":3,"maxItems":200}}),2,30),
 "widget":widget,"props":{"type":"object"},"exploratory":{"type":"boolean"},
 "language":{"enum":["python","javascript","pseudocod"]},
 "starter":{"type":"string","maxLength":4000},
 "tests":arr(obj(["input","expected"],{"input":{"type":"string"},"expected":{"type":"string"},"hidden":{"type":"boolean"}}),1,30),
 "rubric":arr(item,1,20),
 "model_response":{"type":"string","maxLength":2000},
}
step = {"type":"object","required":["id","type","phase","prompt"],"additionalProperties":False,"properties":step_props,
 "allOf":[
  need("numeric","answer",answer=obj(["value"],{"value":{"type":"number"},"tolerance":{"type":"number","minimum":0},"unit":{"type":"string"}})),
  need("expression","answer",answer=obj(["value","variables"],{"value":{"type":"string"},"variables":{"type":"array","items":{"type":"string"},"minItems":1},"check":{"enum":["equivalent","identical"]}})),
  need("choice","options","answer",answer=obj(["correct"],{"correct":{"type":"array","items":ID,"minItems":1,"uniqueItems":True}})),
  need("reorder","items","answer",answer=obj(["order"],{"order":{"type":"array","items":ID,"minItems":2,"uniqueItems":True}})),
  need("match","left","right","answer",answer=obj(["pairs"],{"pairs":arr(obj(["left","right"],{"left":ID,"right":ID}))})),
  need("categorize","items","categories","answer",answer=obj(["assign"],{"assign":{"type":"object","additionalProperties":ID,"minProperties":1}})),
  need("fill","text","answer",answer=obj(["blanks"],{"blanks":arr(obj(["id","accept"],{"id":ID,"accept":{"type":"array","items":{"type":"string"},"minItems":1,"maxItems":50},
        "numeric":{"type":"boolean"},"tolerance":{"type":"number","minimum":0}}))})),
  need("text","answer",answer=obj(["accept"],{"accept":{"type":"array","items":{"type":"string","minLength":1},"minItems":1,"maxItems":50},
        "diacritics":{"enum":["strict","ignore"]},"case":{"enum":["strict","ignore"]}})),
  need("select-text","tokens","answer",answer=obj(["select"],{"select":{"type":"array","items":ID,"minItems":1,"uniqueItems":True}})),
  need("hotspot","image","regions","answer","alt_text",answer=obj(["regions"],{"regions":{"type":"array","items":ID,"minItems":1,"uniqueItems":True}})),
  need("manipulate","widget"),
  need("plot","widget","answer",answer=obj(["kind","value"],{"kind":{"enum":["function","points","region"]},"value":{}})),
  need("code","language","tests"),
  need("reflect","rubric"),
]}
schema = {
 "$schema":"https://json-schema.org/draft/2020-12/schema",
 "$id":"urn:ahaorbis:schema:lesson:0.2",
 "title":"AhaOrbis lesson (schema 0.2)",
 "type":"object",
 "required":["schema","id","title","lang","programme","grade","concepts","serves","estimated_minutes","status","authors","license","misconceptions","steps"],
 "additionalProperties":False,
 "properties":{
  "schema":{"const":"ahaorbis/lesson@0.2"},
  "id":{"type":"string","pattern":r"^[a-z]{2}-[a-z]{2,4}-[a-z0-9]+-[a-z0-9-]+-[0-9]{3}$","description":"Immutable: <country>-<discipline>-<grade>-<slug>-<NNN> (spec 02 §2.4)."},
  "title":{"type":"string","minLength":3,"maxLength":120},
  "lang":{"type":"string","pattern":r"^[a-z]{2,3}(-[A-Za-z0-9]+)*$"},
  "programme":{"type":"string","description":"Primary programme.id (curriculum file)."},
  "also_serves":{"type":"array","items":obj(["programme","serves"],{"programme":{"type":"string"},"serves":{"type":"array","items":CS,"minItems":1,"uniqueItems":True}}),
     "description":"Other programmes whose CS this lesson also serves (spec 02 §2.7)."},
  "grade":{"type":"string","pattern":r"^([IVX]+|CP|[0-9]{1,2})$"},
  "concepts":{"type":"array","items":{"type":"string"},"minItems":1,"maxItems":20,"uniqueItems":True},
  "serves":{"type":"array","items":CS,"minItems":1,"maxItems":40,"uniqueItems":True},
  "estimated_minutes":{"type":"integer","minimum":3,"maximum":20},
  "status":{"enum":["draft","in-review","pilot","released","deprecated"]},
  "authors":{"type":"array","items":{"$ref":"#/$defs/person"},"minItems":1,"maxItems":20},
  "reviewers":{"type":"array","items":{"$ref":"#/$defs/person"},"maxItems":20},
  "ai_assisted":{"type":"boolean"},
  "enrichment":{"type":"boolean","description":"Supplementary lesson for the teacher-reserve time; excluded from release-gate counts (spec 02 §2.7)."},
  "license":{"const":"CC-BY-SA-4.0"},
  "content_notes":{"type":"array","items":{"enum":["sensitive-topic","contested-topic","mature-theme","religion","politics","health"]},"description":"Triggers the extended review panel (spec 08 §8.8)."},
  "misconceptions":{"type":"array","items":obj(["id","description"],{"id":ID,"description":{"type":"string"}}),"maxItems":30},
  "steps":{"type":"array","minItems":3,"maxItems":40,"items":{"$ref":"#/$defs/step"}},
 },
 "allOf":[{"if":{"properties":{"status":{"enum":["pilot","released"]}},"required":["status"]},
           "then":{"required":["reviewers"],"properties":{"reviewers":{"minItems":1}}}}],
 "$defs":{
  "person":obj(["name"],{"name":{"type":"string"},"role":{"type":"string"},"id":ID}),
  "wrong":obj(["feedback"],{"match":{},"misconception":ID,"feedback":{"type":"string","minLength":1,"maxLength":600}}),
  "verify":obj(["sympy"],{"sympy":{"type":"string","maxLength":300,
        "description":"Independent derivation of the key in the restricted expression grammar (spec 04 §4.7). Evaluated by tools/validate, never by the app."}}),
  "media":{"type":"object","required":["id","kind","src","license","source"],"additionalProperties":False,
     "properties":{"id":ID,"kind":{"enum":["image","audio","video"]},"src":{"type":"string","pattern":r"^assets/(?!.*\.\.)[A-Za-z0-9._/-]+$","description":"Relative path under assets/; '..' is not allowed (no path traversal)."},
        "alt":{"type":"string","minLength":1},"transcript":{"type":"string","minLength":1},"captions":{"type":"string","minLength":1},
        "license":{"enum":["CC0-1.0","CC-BY-4.0","CC-BY-3.0","CC-BY-SA-4.0","CC-BY-SA-3.0","LicenseRef-PublicDomain"]},
        "source":{"type":"string","minLength":1},"attribution":{"type":"string","minLength":1}},
     "allOf":[{"if":{"properties":{"license":{"enum":["CC-BY-4.0","CC-BY-3.0","CC-BY-SA-4.0","CC-BY-SA-3.0"]}}},"then":{"required":["attribution"]}},{"if":{"properties":{"kind":{"const":"image"}}},"then":{"required":["alt"]}},
              {"if":{"properties":{"kind":{"enum":["audio","video"]}}},"then":{"required":["transcript"]}}]},
  "step":step}}
out = pathlib.Path(__file__).resolve().parents[2] / "content/schema/lesson.schema.json"
out.write_text(json.dumps(schema, indent=2, ensure_ascii=False) + "\n", encoding="utf-8", newline="\n")
print("ok")
