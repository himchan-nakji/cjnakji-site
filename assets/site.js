(function(){
var d=document,skin=d.documentElement.getAttribute('data-skin')||'c',q=new URLSearchParams(location.search);
/* 홈 문구: 이번 주 디자인에 맞춰 바뀜 */
var COPY={
 a:{eb:'청주 사창동 · 부부가 지켜 온 산낙지 한 상',h:'화려하게 끓이지 않고,<br><em>편안하게</em> 끓입니다.',l:'먹고 나면 속이 편하다는 말을 가장 귀하게 여깁니다. 17년째 부부가 지켜 온 산낙지 한 상.'},
 b:{eb:'청주 사창동 · 낙지대장 범창집',h:'산낙지는<br><em>낙지대장</em>한테<br>맡기세요!',l:'17년째 부부가 끓이는 박속연포탕과 산낙지볶음. 먹고 나면 속이 편해서 자꾸 생각나는 한 상.'},
 c:{eb:'청주 사창동 · 산낙지 보양식 17년',h:'올해 송년회는<br>술자리 말고<br><em>감사의 한 끼</em>로.',l:'박속연포탕과 산낙지볶음 세트. 총무님이 고민할 건 날짜와 인원, 단 두 가지입니다.'}
};
var c=COPY[skin];if(c){var e=d.querySelector('[data-c=eb]'),h=d.querySelector('[data-c=h]'),l=d.querySelector('[data-c=l]');if(e)e.textContent=c.eb;if(h)h.innerHTML=c.h;if(l)l.textContent=c.l;}
/* 미리보기 중에는 페이지를 옮겨도 같은 디자인 유지 */
if(q.get('skin')){d.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href');if(/^(tel:|sms:|https?:|#|mailto:)/.test(h)||/\.(vcf|jpg|png)$/.test(h))return;var p=h.split('#');p[0]+=(p[0].indexOf('?')>-1?'&':'?')+'skin='+q.get('skin')+(q.get('preview')?'&preview=1':'');a.setAttribute('href',p.join('#'));});}
/* 메뉴 */
var bg=d.querySelector('.burger'),mn=d.querySelector('.menu');
if(bg){var mclose=function(){mn.classList.remove('on');bg.setAttribute('aria-expanded',false);d.body.classList.remove('menu-open');};bg.addEventListener('click',function(e){e.stopPropagation();var o=mn.classList.toggle('on');bg.setAttribute('aria-expanded',o);d.body.classList.toggle('menu-open',o);});mn.addEventListener('click',function(e){if(e.target.closest('a'))mclose();});d.addEventListener('click',function(e){if(mn.classList.contains('on')&&!mn.contains(e.target)&&!bg.contains(e.target))mclose();});d.addEventListener('keydown',function(e){if(e.key==='Escape'&&mn.classList.contains('on'))mclose();});}
/* 스크롤 등장 */
var rv=d.querySelectorAll('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}});},{threshold:.12});rv.forEach(function(x){io.observe(x);});}else{rv.forEach(function(x){x.classList.add('in');});}
/* 갤러리 확대 */
var lb=d.querySelector('.lb');
if(lb){var li=lb.querySelector('img'),lp=lb.querySelector('p');
 d.querySelectorAll('[data-zoom]').forEach(function(a){a.addEventListener('click',function(ev){ev.preventDefault();li.src=a.getAttribute('href');li.alt=a.getAttribute('data-cap')||'';lp.textContent=a.getAttribute('data-cap')||'';lb.classList.add('on');});});
 lb.addEventListener('click',function(){lb.classList.remove('on');});d.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on');});}
/* 미리보기 바 */
if(q.get('preview')==='1'){var b=d.createElement('div');b.style.cssText='position:fixed;right:12px;top:12px;z-index:99999;background:#111d;color:#fff;font:600 13px sans-serif;padding:8px 10px;border-radius:99px;display:flex;gap:6px;align-items:center';
 b.innerHTML='<span style="opacity:.7">이번 주 자동:</span><b style="color:#ffd58a">'+himchanRotate.auto().toUpperCase()+'</b>'+['a','b','c'].map(function(k){var u=new URLSearchParams(location.search);u.set('skin',k);u.set('preview','1');return '<a href="?'+u.toString()+'" style="color:'+(k===skin?'#111':'#fff')+';background:'+(k===skin?'#ffd58a':'#fff3')+';padding:3px 10px;border-radius:99px;text-decoration:none">'+k.toUpperCase()+'</a>';}).join('');d.body.appendChild(b);}
})();
