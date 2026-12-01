(function(){
var C=__CFG__;
// one-step demo
var f=document.getElementById('f'),a=document.getElementById('a'),fb=document.getElementById('fb'),box=document.getElementById('lesson'),hi=0;
function say(m,c,tick){fb.className='fb '+(c||'');fb.textContent='';if(tick){var b=document.createElement('b');b.textContent='✓ ';fb.appendChild(b)}fb.appendChild(document.createTextNode(m))}
f.addEventListener('submit',function(ev){ev.preventDefault();
 var v=a.value.replace(/\s+/g,'').replace(',','.');
 if(!v){say(C.empty);a.focus();return}
 if(parseFloat(v)===20&&/^[0-9.]+$/.test(v)){say(C.ok,'ok',true);box.classList.remove('solved');void box.offsetWidth;box.classList.add('solved')}
 else{say(Object.prototype.hasOwnProperty.call(C.wrong,v)?C.wrong[v]:C.wrong._,'bad')}});
document.getElementById('h').addEventListener('click',function(){if(hi<C.hints.length){say(C.hints[hi++])}else{say(C.nohints)}});
// orrery
var map=document.getElementById('map');
if(map){
 var tip=document.getElementById('tip'),links=[].slice.call(map.querySelectorAll('.orrery a')),btns=[].slice.call(map.querySelectorAll('.legend button[data-k]')),pause=document.getElementById('pause'),held=false;
 function show(el){var r=el.getBoundingClientRect(),m=map.getBoundingClientRect();tip.textContent='';tip.appendChild(document.createTextNode(el.getAttribute('data-n')));var s=document.createElement('small');s.textContent=el.getAttribute('data-c');tip.appendChild(s);tip.hidden=false;tip.style.left=(r.left-m.left+r.width/2)+'px';tip.style.top=(r.top-m.top)+'px';map.classList.add('hold')}
 function hide(){tip.hidden=true;if(!held)map.classList.remove('hold')}
 links.forEach(function(el){['mouseenter','focus'].forEach(function(e){el.addEventListener(e,function(){show(el)})});['mouseleave','blur'].forEach(function(e){el.addEventListener(e,hide)})});
 btns.forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')==='true';btns.forEach(function(x){x.setAttribute('aria-pressed','false')});if(on){map.removeAttribute('data-f')}else{b.setAttribute('aria-pressed','true');map.setAttribute('data-f',b.getAttribute('data-k'))}})});
 pause.addEventListener('click',function(){held=!held;pause.setAttribute('aria-pressed',held);pause.textContent=held?C.play:C.pause;map.classList.toggle('hold',held)});
}
// phone rail
var rail=document.getElementById('rail');
if(rail){[].slice.call(document.querySelectorAll('[data-rail]')).forEach(function(b){b.addEventListener('click',function(){rail.scrollBy({left:+b.getAttribute('data-rail')*rail.clientWidth*.8,behavior:'smooth'})})});
 rail.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){rail.scrollBy({left:260,behavior:'smooth'})}if(e.key==='ArrowLeft'){rail.scrollBy({left:-260,behavior:'smooth'})}})}
})();
