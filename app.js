(function(){
var d=document,W=window,rm=W.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=W.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches;
var $=function(s,r){return (r||d).querySelector(s)},$$=function(s,r){return [].slice.call((r||d).querySelectorAll(s))};
// nav
var tog=$('#tog'),nav=$('#nav');
if(tog&&nav){tog.addEventListener('click',function(){var o=nav.classList.toggle('open');tog.setAttribute('aria-expanded',o?'true':'false')});$$('a',nav).forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open')})})}
// header state
var hdr=$('#hdr');var onS=function(){if(hdr)hdr.classList.toggle('s',W.scrollY>24)};onS();W.addEventListener('scroll',onS,{passive:true});
// reveal + count-up
var cnt=function(el){var n=+el.getAttribute('data-n');if(!n||rm){return}var t0=null,txt=el.textContent,suf=txt.replace(/[0-9]+/,'');
  var step=function(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1100),e=1-Math.pow(1-p,3);el.textContent=Math.round(n*e)+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
var rv=$$('[data-r]');
if('IntersectionObserver' in W&&!rm){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.1});
  rv.forEach(function(el,i){el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)});
  var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){cnt(e.target);cio.unobserve(e.target)}})},{threshold:.6});
  $$('[data-n]').forEach(function(el){cio.observe(el)});
}else{rv.forEach(function(el){el.classList.add('in')})}
// before/after
$$('[data-ba]').forEach(function(b){var r=$('input',b);var set=function(){b.style.setProperty('--p',r.value+'%')};r.addEventListener('input',set);set();});
// tabs
var tabs=$$('.tabb');
tabs.forEach(function(t){t.addEventListener('click',function(){var k=t.getAttribute('data-t');
  tabs.forEach(function(x){var on=x===t;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false')});
  $$('.pane').forEach(function(p){var on=p.getAttribute('data-p')===k;p.classList.toggle('on',on);if(on)p.removeAttribute('hidden');else p.setAttribute('hidden','')})})});
// scroll-fill words
var fill=$('#fill');
if(fill){var ws=$$('.w',fill);
  var upd=function(){var r=fill.getBoundingClientRect(),vh=W.innerHeight;var p=(vh*.82-r.top)/(r.height+vh*.25);p=Math.max(0,Math.min(1,p));var n=Math.round(p*ws.length);ws.forEach(function(w,i){w.classList.toggle('on',i<n)})};
  if(rm){ws.forEach(function(w){w.classList.add('on')})}else{upd();W.addEventListener('scroll',upd,{passive:true});W.addEventListener('resize',upd)}}
// sticky scenes
var blks=$$('.blk'),scn=$$('.scn'),dots=$$('.dots li');
if(blks.length&&'IntersectionObserver' in W){
  var setS=function(i){scn.forEach(function(s,k){s.classList.toggle('on',k===i)});dots.forEach(function(s,k){s.classList.toggle('on',k===i)});blks.forEach(function(b,k){b.classList.toggle('on',k===i)})};
  setS(0);
  var sio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)setS(+e.target.getAttribute('data-i'))})},{rootMargin:'-42% 0px -42% 0px'});
  blks.forEach(function(b){sio.observe(b)});
}
// rail (section progress)
var rail=$('.rail');
if(rail&&'IntersectionObserver' in W){
  var links=$$('a',rail),map={};links.forEach(function(a){map[a.getAttribute('data-k')]=a});
  var rio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.remove('on')});var a=map[e.target.id];if(a)a.classList.add('on');rail.classList.toggle('lt-on',e.target.classList.contains('lt'))}})},{rootMargin:'-45% 0px -50% 0px'});
  links.forEach(function(a){var s=d.getElementById(a.getAttribute('data-k'));if(s)rio.observe(s)});
}
// timeline
var stl=$('#stl2');
if(stl){var li=$$('li',stl);var tp=function(){var r=stl.getBoundingClientRect(),vh=W.innerHeight;var p=(vh*.6-r.top)/r.height;p=Math.max(0,Math.min(1,p));stl.style.setProperty('--prog',p.toFixed(3));li.forEach(function(x){var b=x.getBoundingClientRect();x.classList.toggle('on',b.top<vh*.6)})};
  tp();W.addEventListener('scroll',tp,{passive:true});W.addEventListener('resize',tp)}
// carousel
var r2=$('#rail2');
if(r2){var by=function(dir){r2.scrollBy({left:dir*Math.min(320,r2.clientWidth*.8),behavior:rm?'auto':'smooth'})};
  var pv=$('#prev'),nx=$('#next');if(pv)pv.addEventListener('click',function(){by(-1)});if(nx)nx.addEventListener('click',function(){by(1)});
  r2.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){by(1)}else if(e.key==='ArrowLeft'){by(-1)}});}
// hero parallax
var hb=$('.hbg');
if(hb&&!rm){var tk=0;W.addEventListener('scroll',function(){if(tk)return;tk=requestAnimationFrame(function(){tk=0;var y=W.scrollY;if(y<W.innerHeight*1.2)hb.style.transform='translate3d(0,'+(y*.18).toFixed(1)+'px,0)'})},{passive:true})}
// pointer glow + tilt
if(fine&&!rm){
  $$('.glow').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})});
  $$('.tilt').forEach(function(c){var f=0,x=0,y=0;
    c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();x=(e.clientX-r.left)/r.width-.5;y=(e.clientY-r.top)/r.height-.5;
      if(!f)f=requestAnimationFrame(function(){f=0;c.style.setProperty('--ry',(x*7).toFixed(2)+'deg');c.style.setProperty('--rx',(-y*7).toFixed(2)+'deg')})});
    c.addEventListener('pointerleave',function(){c.style.setProperty('--ry','0deg');c.style.setProperty('--rx','0deg')})});
}
})();
