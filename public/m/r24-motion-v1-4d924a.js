(function(){var d=document,h=d.documentElement;function done(){h.classList.remove('r24-m')}
function go(){try{if(!window.gsap){done();return}window.__r24=1;var g=window.gsap;
if(window.ScrollTrigger)g.registerPlugin(ScrollTrigger);if(window.SplitText)g.registerPlugin(SplitText);
var de=(h.lang||'de').slice(0,2)!=='en';
var mm=g.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)',function(){
 var h1=d.querySelector('[data-motion="h1"]'),fr=d.querySelectorAll('[data-motion="frame"]');
 g.set(fr,{autoAlpha:0,y:32});
 var t0=0;
 if(h1&&window.SplitText){g.set(h1,{autoAlpha:1});SplitText.create(h1,{type:'lines',mask:'lines',autoSplit:true,onSplit:function(s){return g.from(s.lines,{y:24,autoAlpha:0,duration:.8,stagger:.08,ease:'power3.out'})}});}
 else if(h1){g.from(h1,{y:24,autoAlpha:0,duration:.8,ease:'power3.out'})}
 if(fr.length)g.to(fr,{autoAlpha:1,y:0,duration:.8,ease:'power3.out',delay:.3});
 done();
 if(!window.ScrollTrigger)return;
 d.querySelectorAll('[data-motion="rows"]').forEach(function(c){g.from(c.children,{y:12,autoAlpha:0,duration:.5,stagger:.06,ease:'power2.out',scrollTrigger:{trigger:c,start:'top 88%',once:true}})});
 d.querySelectorAll('[data-motion="count"]').forEach(function(el){var orig=el.textContent,parts=[],re=/\d[\d.,]*/g,m;
  while((m=re.exec(orig))){var raw=m[0].replace(/[.,](?=\d{3}(\D|$))/g,'');var v=parseFloat(raw.replace(',','.'));if(!isNaN(v))parts.push({i:m.index,s:m[0],v:v})}
  if(!parts.length)return;var o={p:0};
  function fmt(n,src){var r=Math.round(n);var sep=/[.,]\d{3}/.test(src)?(de?'.':','):'';return sep?r.toString().replace(/\B(?=(\d{3})+(?!\d))/g,sep):String(r)}
  function render(){var out='',last=0;parts.forEach(function(p){out+=orig.slice(last,p.i)+fmt(p.v*o.p,p.s);last=p.i+p.s.length});el.textContent=out+orig.slice(last)}
  ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:function(){g.to(o,{p:1,duration:1.4,ease:'power2.out',onUpdate:render,onComplete:function(){el.textContent=orig}});render()}});
 });
 d.querySelectorAll('[data-motion="settle"]').forEach(function(c){var a=c.querySelector('[data-settle="a"]'),b=c.querySelector('[data-settle="b"]');
  var st={trigger:c,start:'top bottom',end:'center 55%',scrub:.6};if(a)g.fromTo(a,{x:-40},{x:0,ease:'none',scrollTrigger:st});if(b)g.fromTo(b,{x:40},{x:0,ease:'none',scrollTrigger:{trigger:c,start:'top bottom',end:'center 55%',scrub:.6}})});
});
done()}catch(e){done()}}
if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',go);else go();
setTimeout(done,3000)})();
