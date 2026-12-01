// Renders site/og-ro.png and og-en.png (share previews) from the built pages. Needs puppeteer-core and Chrome; paths are local to the author machine.
import puppeteer from "puppeteer-core";
const b=await puppeteer.launch({executablePath:"/usr/bin/google-chrome",args:["--no-sandbox"],headless:true});
for(const [f,o,tag] of [["ro.html","og-ro.png","Descoperă ca să înțelegi."],["index.html","og-en.png","Discover to understand."]]){
 const pg=await b.newPage();await pg.setBypassCSP(true);await pg.setViewport({width:1200,height:630});
 await pg.emulateMediaFeatures([{name:"prefers-color-scheme",value:"light"}]);
 await pg.goto("file:///home/claude/heurion/site/"+f);await new Promise(r=>setTimeout(r,3800));
 await pg.evaluate((tag)=>{
  const svg=document.querySelector("#map svg").cloneNode(true);
  const o=document.createElement("div");o.id="ogc";
  o.style.cssText="position:fixed;inset:0;z-index:9999;background:radial-gradient(60rem 40rem at 78% 50%,#dfe6ff,#eef2fb 70%);display:flex;align-items:center;overflow:hidden;font-family:Bricolage,sans-serif";
  const l=document.createElement("div");l.style.cssText="padding-left:70px;width:560px;color:#0d1634";
  l.innerHTML='<div style="font:800 84px/1 Bricolage;font-stretch:85%;letter-spacing:-.03em;display:flex;align-items:center;gap:18px"><svg viewBox="0 0 40 40" width="72" height="72"><circle cx="20" cy="20" r="15" fill="none" stroke="#2036d8" stroke-width="2.6"/><path d="M29 6 L31 12 L37 14 L31 16 L29 22 L27 16 L21 14 L27 12Z" fill="#f2a900"/></svg>AhaOrbis</div><div style="margin-top:34px;font:800 52px/1.05 Bricolage;font-stretch:85%;letter-spacing:-.02em"></div><div style="margin-top:28px;height:8px;width:180px;border-radius:8px;background:linear-gradient(90deg,#2740ff,#00a89d,#f2a900,#d6246e,#7b3fe4)"></div>';
  l.children[1].textContent=tag;
  const r=document.createElement("div");r.style.cssText="position:absolute;right:-70px;top:-35px;width:700px;height:700px";
  svg.removeAttribute("class");svg.setAttribute("width","700");svg.setAttribute("height","700");svg.style.cssText="width:700px;height:700px;display:block";
  svg.querySelectorAll("*").forEach(e=>{e.style.animation="none";e.style.opacity="";e.style.strokeDasharray="none";e.style.strokeDashoffset="0";});
  svg.querySelectorAll(".rr").forEach(e=>{e.style.stroke="#7f8fd0";e.style.strokeWidth="1.8";e.style.opacity=".8"});
  r.append(svg);o.append(l,r);document.body.append(o);
 },tag);
 await new Promise(r=>setTimeout(r,500));
 await pg.screenshot({path:"/home/claude/heurion/site/"+o});await pg.close()}
await b.close();
