
(function(){
if(window.__msInit)return;window.__msInit=1;
window.msCardStarted=true;
var d=document,h=d.documentElement;
function each(s,f){[].forEach.call(d.querySelectorAll(s),f)}
var header=d.querySelector('.ms-header');
if(header){var onS=function(){header.classList.toggle('is-scrolled',(window.scrollY||window.pageYOffset)>4)};requestAnimationFrame(onS);window.addEventListener('scroll',onS,{passive:true})}
var toggles=[].slice.call(d.querySelectorAll('.ms-nav-toggle'));
var fine=window.matchMedia('(hover: hover) and (pointer: fine)');
function panelOf(t){return d.getElementById(t.getAttribute('aria-controls'))}
function isOpen(t){return t.getAttribute('aria-expanded')==='true'}
function setOpen(t,o){t.setAttribute('aria-expanded',o?'true':'false');var p=panelOf(t);if(p)p.classList.toggle('is-open',o)}
function closeAll(ex){toggles.forEach(function(t){if(t!==ex&&isOpen(t))setOpen(t,false)})}
toggles.forEach(function(t){
var item=t.closest('.ms-nav-item'),oT,cT,hoverAt=0;
t.addEventListener('click',function(e){e.preventDefault();var o=!isOpen(t);if(!o&&e.detail>0&&Date.now()-hoverAt<700)o=true;closeAll(t);setOpen(t,o)});
if(item){
item.addEventListener('mouseenter',function(){if(!fine.matches)return;clearTimeout(cT);oT=setTimeout(function(){if(!isOpen(t)){closeAll(t);setOpen(t,true);hoverAt=Date.now()}},80)});
item.addEventListener('mouseleave',function(){if(!fine.matches)return;clearTimeout(oT);cT=setTimeout(function(){setOpen(t,false)},200)});
}
});
d.addEventListener('click',function(e){if(!e.target.closest('.ms-nav-item'))closeAll()});
d.addEventListener('focusin',function(e){if(!e.target.closest('.ms-nav-item'))closeAll()});
var mt=d.querySelector('.ms-menu-toggle'),mm=d.getElementById('ms-mobile-menu');
function setMM(o){if(!mt||!mm)return;mt.setAttribute('aria-expanded',o?'true':'false');mt.setAttribute('aria-label',o?'Menü schließen':'Menü öffnen');mm.classList.toggle('is-open',o)}
if(mt)mt.addEventListener('click',function(){setMM(mt.getAttribute('aria-expanded')!=='true')});
var mq=window.matchMedia('(min-width: 992px)');var onMq=function(e){if(e.matches)setMM(false)};
if(mq.addEventListener)mq.addEventListener('change',onMq);else if(mq.addListener)mq.addListener(onMq);
d.addEventListener('keydown',function(e){if(e.key!=='Escape'&&e.key!=='Esc')return;var open=toggles.filter(isOpen)[0];if(open){setOpen(open,false);open.focus();return}if(mt&&mt.getAttribute('aria-expanded')==='true'){setMM(false);mt.focus()}});
each('.ms-mm-toggle',function(t){t.addEventListener('click',function(){var o=t.getAttribute('aria-expanded')!=='true';t.setAttribute('aria-expanded',o?'true':'false');var p=d.getElementById(t.getAttribute('aria-controls'));if(p)p.classList.toggle('is-open',o)})});
each('.ms-wf form',function(wf){wf.addEventListener('submit',function(e){e.preventDefault();e.stopImmediatePropagation();var inp=wf.querySelector('input[name="website"]'),v=inp?inp.value.trim():'',w=wf.closest('[data-branche]'),b=w?w.getAttribute('data-branche'):'';try{if(v)sessionStorage.setItem('ms_website',v)}catch(err){}window.location.href='/kostenloser-check'+(b?'?branche='+encodeURIComponent(b):'')},true)});
each('form[data-name^="Kostenloser Check"],form[data-name^="Free Check"],form[data-name="Kontakt"]',function(f){
var msg=function(i){var v=i.validity;return (v.valueMissing?i.getAttribute('data-ms-err'):(i.getAttribute('data-ms-err-type')||i.getAttribute('data-ms-err')))||i.validationMessage};
var fld=function(i){return i.closest('.ms-ck-field')};
var show=function(i){var id=i.id+'-err',p=d.getElementById(id);if(!p){p=d.createElement('p');p.className='ms-ck-err';p.id=id;i.insertAdjacentElement('afterend',p);i.setAttribute('aria-describedby',id)}p.textContent=msg(i);i.setAttribute('aria-invalid','true');var w=fld(i);if(w)w.setAttribute('data-invalid','')};
var hide=function(i){var p=d.getElementById(i.id+'-err');if(p)p.parentNode.removeChild(p);i.removeAttribute('aria-describedby');i.removeAttribute('aria-invalid');var w=fld(i);if(w)w.removeAttribute('data-invalid')};
var first=null;
f.addEventListener('invalid',function(e){var i=e.target;e.preventDefault();show(i);if(!first){first=i;setTimeout(function(){if(first)first.focus();first=null},0)}},true);
f.addEventListener('input',function(e){var i=e.target;if(i.hasAttribute('aria-invalid')&&i.checkValidity())hide(i)});
f.addEventListener('blur',function(e){var i=e.target;if(/^(INPUT|TEXTAREA)$/.test(i.tagName)&&i.value&&!i.checkValidity())show(i)},true);
var done=f.parentNode&&f.parentNode.querySelector('.w-form-done');
if(done)new MutationObserver(function(){if(getComputedStyle(done).display!=='none'&&d.activeElement!==done)done.focus()}).observe(done,{attributes:true,attributeFilter:['style']});
});
each('.ms-faq-q',function(b){b.addEventListener('click',function(){var it=b.closest('.ms-faq-item'),o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o?'true':'false');if(it)it.classList.toggle('is-open',o)})});
d.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-ms-video]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();var id=a.getAttribute('data-ms-video'),f=d.createElement('div'),i=d.createElement('iframe');f.className='ms-video-frame';i.src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0';i.title=(a.getAttribute('aria-label')||'Video').replace('Video abspielen: ','');i.setAttribute('allow','autoplay; encrypted-media; picture-in-picture; fullscreen');i.setAttribute('allowfullscreen','');f.appendChild(i);a.parentNode.replaceChild(f,a);i.focus()});
})();

;

(function(){
if(window.__msCal)return;window.__msCal=1;
var CAL='https://calendly.com/peer-mangostudio/let-s-talk-about-your-business';
var BOOK=['Gespräch buchen','Website besprechen','Gespräch mit Peer buchen','Report bestellen','Fix anfragen','Fix, Guided anfragen','Fix, Done for You anfragen','Projekt besprechen'];
var calQ=[],calS=null;
var cal=function(cb,fail){if(window.Calendly){cb();return;}calQ.push(cb);if(calS)return;var l=document.createElement('link');l.rel='stylesheet';l.href='https://assets.calendly.com/assets/external/widget.css';document.head.appendChild(l);calS=document.createElement('script');calS.src='https://assets.calendly.com/assets/external/widget.js';calS.async=true;calS.onload=function(){var q=calQ;calQ=[];q.forEach(function(f){f();});};calS.onerror=function(){calQ=[];calS=null;if(fail)fail();};document.head.appendChild(calS);};
[].forEach.call(document.querySelectorAll('a'),function(a){if(a.closest('[data-calendly-inline]'))return;var x=a.querySelector('[class$="_text"]')||a;var t=x.textContent.replace(/\s+/g,' ').trim();if(BOOK.some(function(b){return t.slice(-b.length)===b;}))a.setAttribute('data-calendly','');});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-calendly]');if(!a||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();var n=document.querySelector('.ms-menu-toggle[aria-expanded="true"]');if(n)n.click();var href=a.getAttribute('href')||'/kontakt';cal(function(){Calendly.initPopupWidget({url:CAL});},function(){location.href=href;});});
document.addEventListener('pointerover',function(e){if(e.target.closest&&e.target.closest('[data-calendly]'))cal(function(){});},{passive:true});
[].forEach.call(document.querySelectorAll('[data-calendly-inline]'),function(el){var run=function(){cal(function(){el.innerHTML='';Calendly.initInlineWidget({url:CAL,parentElement:el});});};if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){io.disconnect();run();}},{rootMargin:'600px'});io.observe(el);}else{run();}});
})();
