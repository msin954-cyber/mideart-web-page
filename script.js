/* BEYOND THE LIGHT — script.js (Vanilla JS). 각 init 함수는 독립 실행되며 하나가 실패해도 나머지는 동작합니다. */
'use strict';
/* ===== 설정값 (수정 위치) ===== */
var CONFIG={min:'2027-03-01',max:'2027-05-31',closedDay:1,times:['10:00','12:00','14:00','16:00','18:00'],maxPeople:10,
 price:{adult:{base:20000,pre:16000},teen:{base:15000,pre:12000}}};  // 시연용 가정값
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var won=function(n){return n.toLocaleString('ko-KR')+'원'};
function safe(fn){try{fn()}catch(e){console.warn('[init 실패]',fn.name,e)}}
/* 숨김 방지: JS 오류 시 등장 효과 해제 */
window.addEventListener('error',function(){document.documentElement.classList.remove('reveal-on')});

/* 현재 섹션 공유 상태 (메뉴 활성·포인터 색상·06 포인터 해제) */
var State={sec:'hero',onSection:function(){}};
function initNavigation(){
 var nav=$('#nav'),b=$('.burger');
 function close(){nav.classList.remove('open');b.setAttribute('aria-expanded','false');b.setAttribute('aria-label','메뉴 열기')}
 b.addEventListener('click',function(){var o=nav.classList.toggle('open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'메뉴 닫기':'메뉴 열기')});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
 $$('a',nav).forEach(function(a){a.addEventListener('click',close)});
 $$('.hd [data-c]').forEach(function(a){a.style.setProperty('--hc',a.dataset.c)});
 var secs=$$('main section[id]');
 if(!('IntersectionObserver'in window))return;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;State.sec=e.target.id;
  $$('#nav a').forEach(function(a){a.setAttribute('aria-current',a.getAttribute('href')==='#'+State.sec)});State.onSection(e.target)})},{rootMargin:'-45% 0px -50% 0px'});
 secs.forEach(function(s){io.observe(s)});
}
function initScrollReveal(){
 if(!('IntersectionObserver'in window))return;
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
 $$('.rv').forEach(function(n){io.observe(n)});document.documentElement.classList.add('reveal-on');
 /* ZONE 세로 진행 표시 */
 var zi=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)$$('.zn a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-40% 0px -50% 0px'});
 $$('.ch').forEach(function(c){zi.observe(c)});
}
function initHeroVideo(){
 var v=$('#hero-video'),fail=$('#heroFail'),rp=$('#heroReplay');if(!v)return;
 function showFail(){fail.hidden=false;v.style.visibility='hidden'}
 var s=$('source',v);if(s)s.addEventListener('error',showFail);v.addEventListener('error',showFail);
 v.loop=false;
 v.addEventListener('ended',function(){rp.hidden=false});  // 1회 재생 후 포스터 + 다시 보기
 rp.addEventListener('click',function(){rp.hidden=true;v.currentTime=0;v.play().catch(function(){v.controls=true})});
 var p=v.play();if(p&&p.catch)p.catch(function(){v.controls=true});  // 자동재생 차단 시 재생 버튼 표시
}
function initFilmPlayers(){
 var vs=$$('.fv'),fmt=function(t){var m=Math.floor(t/60),s=Math.round(t%60);return m+':'+('0'+s).slice(-2)};
 vs.forEach(function(v){
  var em=$('em',v.closest('figure'));
  function dur(){if(em&&isFinite(v.duration))em.textContent='재생시간 '+fmt(v.duration)}
  v.addEventListener('loadedmetadata',dur);if(v.readyState>0)dur();
  v.addEventListener('play',function(){vs.forEach(function(o){if(o!==v)o.pause()})});  // 한 번에 하나만 재생
 });
 if('IntersectionObserver'in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)e.target.pause()})},{threshold:.05});vs.forEach(function(v){io.observe(v)})}
 /* 영상 로딩 실패 안내 */
 vs.forEach(function(v){var s=$('source',v);s.addEventListener('error',function(){var m=document.createElement('p');m.className='mu';m.textContent='영상을 불러오지 못했습니다. assets/videos/ 파일을 확인해 주세요.';v.after(m)})});
}
function initGallery(){
 var lb=$('#lb'),img=$('img',lb),cnt=$('.lbc',lb),btns=$$('.gb'),i=0,opener=null,x0=null;
 var pad=function(n){return('0'+n).slice(-2)};
 function show(n){i=(n+btns.length)%btns.length;var s=$('img',btns[i]);img.src=s.src;img.alt=s.alt;cnt.textContent=pad(i+1)+' / '+pad(btns.length)}
 function open(n,o){opener=o;show(n);lb.hidden=false;document.body.style.overflow='hidden';$('.lbx',lb).focus()}
 function close(){lb.hidden=true;document.body.style.overflow='';if(opener)opener.focus()}
 btns.forEach(function(b,n){b.addEventListener('click',function(){open(n,b)})});
 $('.lbx',lb).addEventListener('click',close);$('.lbp',lb).addEventListener('click',function(){show(i-1)});$('.lbn',lb).addEventListener('click',function(){show(i+1)});
 lb.addEventListener('click',function(e){if(e.target===lb)close()});
 document.addEventListener('keydown',function(e){if(lb.hidden)return;
  if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(i-1);else if(e.key==='ArrowRight')show(i+1);
  else if(e.key==='Tab'){var f=$$('button',lb),k=f.indexOf(document.activeElement);e.preventDefault();f[(k+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
 lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
 lb.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>50)show(i+(d<0?1:-1))},{passive:true});
 $$('.gb img').forEach(function(m){m.addEventListener('error',function(){m.alt=m.alt+' (이미지 교체 예정)'})});
}
function initCursor(){
 if(reduce||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
 var cur=$('.cur'),g=$('.cg'),d=$('.cd'),lab=$('.cl'),N=6,tr=[],hist=[],mx=-99,my=-99,px=-99,py=-99,run=false,last=0,hide=false,secColor='#A594CC';
 for(var n=0;n<N;n++){var t=document.createElement('i');t.className='tr';cur.appendChild(t);tr.push(t)}
 function active(){var on=State.sec!=='ticket'&&!hide;cur.classList.toggle('on',on);document.body.classList.toggle('has-cur',State.sec!=='ticket')}
 State.onSection=function(s){secColor=s.dataset.cur||secColor;if(State.sec!=='ticket')cur.style.setProperty('--cc',secColor);active()};
 function loop(ts){var dt=Math.min(40,ts-last||16);last=ts;var k=1-Math.pow(1-.24,dt/16.67);
  var ox=px,oy=py;px+=(mx-px)*k;py+=(my-py)*k;var sp=Math.hypot(px-ox,py-oy);
  g.style.transform=d.style.transform=lab.style.transform='translate('+px+'px,'+py+'px)';
  hist.unshift([px,py]);if(hist.length>40)hist.pop();
  tr.forEach(function(t,j){var h=hist[(j+1)*4]||hist[hist.length-1]||[px,py];t.style.transform='translate('+h[0]+'px,'+h[1]+'px)';t.style.opacity=Math.min(.7,sp/5)*(1-j/N)});  // 이동 중에만 혜성 잔상
  if(Math.abs(mx-px)<.1&&Math.abs(my-py)<.1&&sp<.05){run=false;tr.forEach(function(t){t.style.opacity=0});return}
  requestAnimationFrame(loop)}
 function kick(){if(!run&&!document.hidden){run=true;last=0;requestAnimationFrame(loop)}}
 document.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;if(px<0){px=mx;py=my}hide=!!e.target.closest('video,input,select,textarea,.lb');active();
  var v=e.target.closest('[data-view]');lab.textContent=v?'VIEW':'';lab.classList.toggle('on',!!v);kick()},{passive:true});
 document.addEventListener('mouseover',function(e){var a=e.target.closest('.hd [data-c]');cur.style.setProperty('--cc',a?a.dataset.c:secColor)});  // 메뉴 호버색 연동
 document.addEventListener('mousedown',function(e){if(State.sec==='ticket')return;var p=document.createElement('i');p.className='pulse';p.style.left=e.clientX+'px';p.style.top=e.clientY+'px';document.body.appendChild(p);setTimeout(function(){p.remove()},650)});
 document.addEventListener('visibilitychange',function(){if(document.hidden)run=false});
 document.addEventListener('mouseleave',function(){cur.classList.remove('on')});
}
function initTicketDemo(){
 var f=$('#bForm')||$('#bookForm'),dt=$('#bDate'),tm=$('#bTime'),ad=$('#bAdult'),te=$('#bTeen'),sum=$('#bSum'),err=$('#bErr'),done=$('#bDone');if(!f)return;
 tm.innerHTML=CONFIG.times.map(function(t){return'<option>'+t+'</option>'}).join('');
 var P=CONFIG.price;
 function calc(){var a=Math.max(0,+ad.value||0),t=Math.max(0,+te.value||0),base=a*P.adult.base+t*P.teen.base,pre=a*P.adult.pre+t*P.teen.pre;
  sum.textContent='정가 '+won(base)+' → 사전 예매 '+won(pre)+' (20% 할인 시연, 할인액 '+won(base-pre)+')';return{a:a,t:t,base:base,pre:pre}}
 function check(){var c=calc(),m='';
  if(!dt.value)m='방문 날짜를 선택해 주세요.';
  else{var d=new Date(dt.value+'T00:00:00'),n=new Date();n.setHours(0,0,0,0);
   if(dt.value<CONFIG.min||dt.value>CONFIG.max)m='전시 기간(2027.03.01.~2027.05.31.) 내 날짜를 선택해 주세요.';
   else if(d<n)m='지난 날짜는 선택할 수 없습니다.';
   else if(d.getDay()===CONFIG.closedDay)m='월요일은 휴관입니다. 공휴일 예외는 추후 안내됩니다.'}
  if(!m&&c.a+c.t<1)m='인원을 1명 이상 선택해 주세요.';
  if(!m&&(c.a>CONFIG.maxPeople||c.t>CONFIG.maxPeople))m='인원은 유형별 최대 '+CONFIG.maxPeople+'명(시연 가정)입니다.';
  err.textContent=m;return m?null:c}
 [dt,tm,ad,te].forEach(function(el){el.addEventListener('input',function(){calc();err.textContent=''})});calc();
 f.addEventListener('submit',function(e){e.preventDefault();var c=check();if(!c)return;
  $('#bSumary').textContent=dt.value+' '+tm.value+' · 일반 '+c.a+'명, 청소년 '+c.t+'명 · 합계 '+won(c.pre);
  f.hidden=true;done.hidden=false;$('#bMsg').hidden=true;$('#bFinal').hidden=false;done.focus()});
 $('#bBack').addEventListener('click',function(){done.hidden=true;f.hidden=false});
 $('#bOk').addEventListener('click',function(){$('#bFinal').hidden=true;$('#bMsg').hidden=false;done.focus()});
}
/* 시작 */
function start(){[initNavigation,initScrollReveal,initHeroVideo,initFilmPlayers,initGallery,initCursor,initTicketDemo].forEach(safe)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
