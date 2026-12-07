/* 힘찬낙지명가 디자인 로테이션
   order : 노출 순서 (c=예약 전환형, a=전통 프리미엄, b=낙지대장)
   days  : 며칠마다 다음 디자인으로 넘어갈지
   pin   : 'a'|'b'|'c' 로 지정하면 고정 (null이면 자동)
   주소 뒤에 ?skin=a 를 붙이면 해당 디자인 미리보기, &preview=1 을 더하면 전환 바가 보입니다. */
window.himchanRotate={
  order:['c','a','b'],
  epoch:Date.UTC(2026,10,29,15,0,0),
  days:7,
  pin:null,
  auto:function(){var n=Math.max(0,Math.floor((Date.now()-this.epoch)/(this.days*864e5)));return this.pin||this.order[n%this.order.length];},
  pick:function(search){var s=new URLSearchParams(search||'').get('skin');return /^[abc]$/.test(s||'')?s:this.auto();}
};
document.documentElement.setAttribute('data-skin',himchanRotate.pick(location.search));

/* 겨울 테마: 12월~2월 자동 (주소 뒤 ?season=winter 로 미리보기, ?season=off 로 끄기) */
(function(){var q=new URLSearchParams(location.search).get('season');var m=new Date().getMonth();var on=q==='winter'||(q!=='off'&&(m===11||m===0||m===1));
if(on){document.documentElement.setAttribute('data-season','winter');document.documentElement.setAttribute('data-xmsg',m===11||q==='winter'&&m!==0&&m!==1?'xmas':'newyear');}})();
