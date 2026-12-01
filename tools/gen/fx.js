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
document.addEventListener('click',function(ev){
 if(mq.matches||ev.button)return;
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
