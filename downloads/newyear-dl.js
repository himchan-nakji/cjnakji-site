(function(){
var ua=navigator.userAgent,and=/Android/i.test(ua),ios=/iPhone|iPad|iPod/i.test(ua),mob=and||ios;
function tag(t,s,x){var e=document.createElement(t);e.style.cssText=s;if(x)e.innerHTML=x;return e}
var B='display:block;width:100%;box-sizing:border-box;border:0;border-radius:14px;padding:18px 10px;margin:12px 0;font:700 22px/1.4 GM,sans-serif;text-align:center;text-decoration:none;cursor:pointer;';
function chromeUrl(name){var u=new URL(location.href);u.searchParams.set('save',name);return 'intent://'+u.host+u.pathname+u.search+'#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url='+encodeURIComponent(u.href)+';end'}
async function save(a,msg){var url=a.href,ext=url.indexOf('.mp4')>0?'.mp4':'.jpg',base=url.split('/').pop().split('?')[0].replace(/\.[a-z0-9]+$/,'');
 if(msg)msg.textContent='내려받는 중입니다. 잠시만 기다려 주세요.';
 try{var r=await fetch(url);if(!r.ok)throw 0;var b=await r.blob(),o=URL.createObjectURL(b),k=document.createElement('a');k.href=o;k.download=mob?'himchan_newyear_'+base+ext:(a.getAttribute('download')||base+ext);k.dataset.raw='1';document.body.appendChild(k);k.click();k.remove();setTimeout(function(){URL.revokeObjectURL(o)},60000);
  if(msg)msg.textContent=mob?'저장을 눌렀습니다. 갤러리나 내 파일의 다운로드 폴더를 확인해 주세요.':'내려받았습니다. 다운로드 폴더를 확인해 주세요.'}
 catch(e){if(msg)msg.textContent='인터넷이 잠시 끊겼습니다. 다시 눌러 주세요.'}}
function open(a,first){var old=document.getElementById('dlBox');if(old)old.remove();var vid=a.href.indexOf('.mp4')>0;
 var w=tag('div','position:fixed;inset:0;z-index:9999;background:#fdf6ea;color:#2d1a10;overflow:auto;padding:18px;font:500 20px/1.6 GM,sans-serif;word-break:keep-all');w.id='dlBox';
 var c=tag('div','max-width:560px;margin:auto');w.appendChild(c);
 var x=tag('button',B+'background:#fff;color:#9c1f1f;border:3px solid #9c1f1f;margin-top:0','닫기');x.onclick=function(){w.remove()};c.appendChild(x);
 var m=tag('p','font-weight:700;color:#1f6b3a;margin:8px 0',first?'아래 초록 단추를 눌러 주세요.':'');m.id='dlMsg';c.appendChild(m);
 var s=tag('button',B+'background:#1f6b3a;color:#fff',vid?'영상 저장하기':'그림 저장하기');s.id='dlSave';s.onclick=function(){save(a,m)};c.appendChild(s);
 if(and){c.appendChild(tag('p','margin:14px 0 0','<b>저장이 안 되면</b> 아래 파란 단추로 크롬에서 여세요. 카톡이나 텔레그램 안에서는 저장이 막힐 수 있습니다.'));var g=tag('a',B+'background:#1e63c4;color:#fff','크롬에서 열어 저장하기');g.id='dlChrome';g.href=chromeUrl(a.href.split('/').pop().split('?')[0]);c.appendChild(g)}
 if(!vid)c.appendChild(tag('p','margin:14px 0','그래도 안 되면 아래 그림을 <b>2초쯤 꾹 누르고 이미지 저장</b>을 고르세요.'));
 var v=document.createElement(vid?'video':'img');v.src=a.href;v.style.cssText='display:block;width:100%;height:auto;border-radius:14px;-webkit-touch-callout:default;user-select:auto';if(vid){v.controls=true;v.playsInline=true}c.appendChild(v);document.body.appendChild(w);return m}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[download]');if(!a||a.dataset.raw)return;e.preventDefault();var m=open(a);save(a,m)});
window.nyOpenSave=function(sel){var a=document.querySelector(sel);if(a){var m=open(a);save(a,m)}};
var q=new URLSearchParams(location.search).get('save');if(q){var l=[].slice.call(document.querySelectorAll('a[download]')).find(function(a){return a.href.split('/').pop().split('?')[0]===q});if(l)open(l,true)}
})();