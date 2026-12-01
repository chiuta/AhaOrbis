// colour theme: saved choice, else system; toggled by .tt buttons; storage failures ignored
(function(){
 var root=document.documentElement,btns=[].slice.call(document.querySelectorAll('.tt'));
 function cur(){return root.getAttribute('data-theme')==='dark'?'dark':'light'}
 function paint(){var d=cur()==='dark';btns.forEach(function(b){var l=b.getAttribute(d?'data-l':'data-d');b.textContent=(d?'\u2600 ':'\u263E ')+l;b.setAttribute('aria-label',l)})}
 var t=null;try{t=localStorage.getItem('ahaorbis-theme')}catch(e){}
 if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
 root.setAttribute('data-theme',t);paint();
 btns.forEach(function(b){b.addEventListener('click',function(){var n=cur()==='dark'?'light':'dark';root.setAttribute('data-theme',n);try{localStorage.setItem('ahaorbis-theme',n)}catch(e){}paint()})});
})();
// click effect: ring + star/dot burst at the pointer; links wait a moment so it is seen. Off under reduced motion.
(function(){
var mq=window.matchMedia('(prefers-reduced-motion: reduce)');
var COL=['#2036d8','#f2a900','#0aa89a','#d6246e','#7a3fd0','#e8532a','#3d9a24'];
var layer=document.createElement('div');layer.setAttribute('aria-hidden','true');
layer.style.cssText='position:fixed;left:0;top:0;width:0;height:0;pointer-events:none;z-index:999';
document.body.appendChild(layer);
function burst(x,y,big){
 var ring=document.createElement('span'),s=ring.style;
 s.cssText='position:absolute;border-radius:50%;border:3px solid '+COL[(Math.random()*COL.length)|0]+';left:'+(x-8)+'px;top:'+(y-8)+'px;width:16px;height:16px';
 layer.appendChild(ring);
 var a=ring.animate([{transform:'scale(1)',opacity:.9},{transform:'scale('+(big?16:9)+')',opacity:0}],{duration:620,easing:'cubic-bezier(.2,.7,.2,1)'});
 a.onfinish=function(){ring.remove()};
 var n=big?26:16;
 for(var i=0;i<n;i++){
  var p=document.createElement('span'),star=i%3===0,sz=star?12+Math.random()*10:5+Math.random()*6,ang=Math.PI*2*i/n+Math.random()*.5,d=(big?110:70)+Math.random()*(big?130:80);
  p.style.cssText='position:absolute;left:'+(x-sz/2)+'px;top:'+(y-sz/2)+'px;width:'+sz+'px;height:'+sz+'px;background:'+COL[(Math.random()*COL.length)|0]+';'+(star?'clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)':'border-radius:50%');
  layer.appendChild(p);
  var dx=Math.cos(ang)*d,dy=Math.sin(ang)*d+40;
  var an=p.animate([{transform:'translate(0,0) rotate(0) scale(1)',opacity:1},{transform:'translate('+dx+'px,'+dy+'px) rotate('+(Math.random()*540-270)+'deg) scale(.2)',opacity:0}],{duration:620+Math.random()*420,easing:'cubic-bezier(.15,.7,.3,1)'});
  an.onfinish=(function(q){return function(){q.remove()}})(p);
 }
}
window.__fxBurst=burst;
document.addEventListener('click',function(ev){
 if(mq.matches||ev.button||document.documentElement.classList.contains('a11y-rm'))return;
 var el=ev.target.closest&&ev.target.closest('a[href],button,summary,[role=button],.rail');
 if(!el||el.disabled)return;
 var r=el.getBoundingClientRect(),x=ev.clientX||r.left+r.width/2,y=ev.clientY||r.top+r.height/2;
 burst(x,y,el.matches('.btn,.tile,.lang,a.brand'));
 if(el.tagName==='A'&&!ev.defaultPrevented&&!ev.ctrlKey&&!ev.metaKey&&!ev.shiftKey&&!ev.altKey){
  var h=el.getAttribute('href')||'',t=el.getAttribute('target');
  if(h.charAt(0)!=='#'&&!el.hasAttribute('download')&&(!t||t==='_self')){
   ev.preventDefault();var u=el.href;setTimeout(function(){location.href=u},330);
  }
 }
},true);
})();
// zoom bar (right, centred) and share bar (left): same idea as the other chiuta.ro apps. No external scripts.
(function(){
 if(window.self!==window.top||!(window.CSS&&CSS.supports&&CSS.supports('zoom','1.1')))return;
 var ro=document.documentElement.lang==='ro',root=document.documentElement,z=1,A=1,KEY='ahaorbis.view';
 var S=ro?{zin:'Mărește',zout:'Micșorează',zr:'Resetează zoom-ul',zl:'Zoom',sh:'Distribuie',cp:'Copiază linkul',ok:'Link copiat',nat:'Distribuie…',mail:'E-mail',hide:'Ascunde bara de distribuire'}:{zin:'Zoom in',zout:'Zoom out',zr:'Reset zoom',zl:'Zoom',sh:'Share',cp:'Copy link',ok:'Link copied',nat:'Share…',mail:'Email',hide:'Hide share bar'};
 try{var v=parseFloat(localStorage.getItem(KEY));if(v>=.6&&v<=2.2)z=v}catch(e){}
 var bars=[];
 function total(){return Math.round(A*z*100)/100}
 function apply(){var T=total();if(Math.abs(T-1)<.005)root.style.removeProperty('zoom');else root.style.zoom=String(T);if(typeof zp!=='undefined'){zp.textContent=Math.round(T*100)+'%';zp.classList.toggle('on',Math.abs(z-1)>=.005)}bars.forEach(function(b){b.style.zoom=String(Math.round(1e4/T)/1e4)});try{if(Math.abs(z-1)<.005)localStorage.removeItem(KEY);else localStorage.setItem(KEY,String(z))}catch(e){}}
 // optimal default: base text size to a comfortable target for the screen, checked against new horizontal scrolling
 function fit(){
  A=1;root.style.removeProperty('zoom');
  var base=parseFloat(getComputedStyle(document.body).fontSize)||16,vw=window.innerWidth,tgt=vw<600?18:vw<1024?19:20;
  var f=Math.min(tgt/base,26/base,2.2);if(!(f>1.02)){apply();return}
  var h0=root.scrollWidth>root.clientWidth+1;if(h0){apply();return}
  for(var k=0;k<3;k++){A=Math.round(f*100)/100;root.style.zoom=String(A);if(h0||root.scrollWidth<=root.clientWidth+1)break;f=1+(f-1)/2;if(f<1.03){A=1;break}}
  if(!h0&&root.scrollWidth>root.clientWidth+1)A=1;
  apply();
 }
 function mk(tag,cls,txt,label){var n=document.createElement(tag);n.className=cls;if(txt)n.textContent=txt;if(label){n.setAttribute('aria-label',label);n.title=label}return n}
 var zb=mk('aside','vbar zbar');zb.setAttribute('aria-label',S.zl);
 var zp=mk('div','vb vp','100%');zp.setAttribute('role','status');var zr=mk('button','vb','\u21BA',S.zr);zr.type='button';
 function step(d){z=Math.max(.6,Math.min(2.2/A,Math.round((z+d)*10)/10));apply()}
 var zi=mk('button','vb','+',S.zin),zo=mk('button','vb','\u2212',S.zout);zi.type=zo.type='button';
 zi.addEventListener('click',function(){step(.1)});zo.addEventListener('click',function(){step(-.1)});zr.addEventListener('click',function(){z=1;fit()});
 zb.appendChild(zi);zb.appendChild(zp);zb.appendChild(zo);zb.appendChild(zr);
 var url=location.protocol==='file:'?'https://ahaorbis.chiuta.ro/':location.origin+location.pathname,title=document.title,q=encodeURIComponent;
 var sb=mk('aside','vbar sbar');sb.setAttribute('aria-label',S.sh);var SK='ahaorbis.share';
 [['W','WhatsApp','https://wa.me/?text='+q(title+' '+url)],['T','Telegram','https://t.me/share/url?url='+q(url)+'&text='+q(title)],['f','Facebook','https://www.facebook.com/sharer/sharer.php?u='+q(url)],['X','X','https://twitter.com/intent/tweet?url='+q(url)+'&text='+q(title)],['in','LinkedIn','https://www.linkedin.com/sharing/share-offsite/?url='+q(url)],['@',S.mail,'mailto:?subject='+q(title)+'&body='+q(url)]].forEach(function(d){var a=mk('a','vb',d[0],d[1]);a.href=d[2];a.target='_blank';a.rel='noopener noreferrer';sb.appendChild(a)});
 var cp=mk('button','vb','⧉',S.cp);cp.type='button';cp.addEventListener('click',function(){var done=function(){cp.textContent='✓';cp.setAttribute('aria-label',S.ok);setTimeout(function(){cp.textContent='⧉';cp.setAttribute('aria-label',S.cp)},1600)};try{navigator.clipboard.writeText(url).then(done,function(){})}catch(e){}});sb.appendChild(cp);
 if(navigator.share){var ns=mk('button','vb','↗',S.nat);ns.type='button';ns.addEventListener('click',function(){navigator.share({title:title,url:url}).catch(function(){})});sb.appendChild(ns)}
 var hide=mk('button','vb vx','\u2715',S.hide);hide.type='button';sb.appendChild(hide);
 var show=mk('button','vbar vshow','\u2197 '+S.sh,S.sh);show.type='button';
 function vis(on){sb.hidden=!on;show.hidden=on;try{localStorage.setItem(SK,on?'1':'0')}catch(e){}}
 hide.addEventListener('click',function(){vis(false);show.focus()});show.addEventListener('click',function(){vis(true)});
 document.body.appendChild(zb);document.body.appendChild(sb);document.body.appendChild(show);bars=[zb,sb,show];
 var on=true;try{on=localStorage.getItem(SK)!=='0'}catch(e){}sb.hidden=!on;show.hidden=on;fit();window.addEventListener('load',fit);
})();
