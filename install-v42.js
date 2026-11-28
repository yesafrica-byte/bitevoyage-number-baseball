(()=>{'use strict';
const btn=document.getElementById('install'),status=document.getElementById('status'),help=document.getElementById('help'),device=document.getElementById('device'),play=document.getElementById('play'),copy=document.getElementById('copy');
let promptEvent=null,confirmed=false,busy=false;
const mode=matchMedia('(display-mode: standalone)');
const standalone=()=>mode.matches||navigator.standalone===true;
const ua=navigator.userAgent||'';const ios=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);const inApp=/FBAN|FBAV|Instagram|Threads|KAKAOTALK|NAVER\s*\(|; wv\)/i.test(ua);
device.textContent=ios?'Safari에서 공유 버튼 → 홈 화면에 추가 → 추가를 선택하세요.':/Android/i.test(ua)?'Chrome 메뉴(⋮) → 앱 설치 또는 홈 화면에 추가를 선택하세요.':'Chrome 또는 Edge 메뉴에서 앱 설치를 선택하세요. 지원하지 않으면 북마크를 사용하세요.';
function refresh(){const done=confirmed||standalone();btn.hidden=done;btn.disabled=busy;btn.classList.toggle('primary',!!promptEvent);play.classList.toggle('primary',done||!promptEvent);btn.textContent=promptEvent?'홈 화면에 아이콘 추가':'홈 화면에 추가 방법';help.open=!done&&!promptEvent;status.textContent=done?'홈 화면 아이콘에서 숫자야구를 바로 열 수 있습니다.':promptEvent?'이 브라우저에서 설치할 수 있습니다.':inApp?'앱 내부 브라우저에서는 설치가 제한될 수 있습니다. 외부 브라우저에서 열어 주세요.':'자동 설치가 지원되지 않으면 아래 안내를 이용하세요.';}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;refresh();});
window.addEventListener('appinstalled',()=>{confirmed=true;promptEvent=null;refresh();});
if(mode.addEventListener)mode.addEventListener('change',refresh);
btn.addEventListener('click',async()=>{if(busy)return;if(!promptEvent){help.open=true;return;}const p=promptEvent;promptEvent=null;busy=true;refresh();let message='';try{await p.prompt();const choice=await p.userChoice;message=choice.outcome==='accepted'?'설치 요청을 완료했습니다. 홈 화면을 확인하세요.':'설치를 취소했습니다. 브라우저 메뉴에서 다시 시도할 수 있습니다.';}catch(e){message='자동 설치창을 열 수 없습니다. 아래 안내를 이용하세요.';}finally{busy=false;refresh();if(!confirmed&&message)status.textContent=message;}});
copy.hidden=false;copy.addEventListener('click',async()=>{const url=new URL('./install.html',location.href).href;try{if(!navigator.clipboard)throw Error('clipboard');await navigator.clipboard.writeText(url);status.textContent='설치 페이지 주소를 복사했습니다.';}catch(e){const t=document.createElement('input');t.value=url;t.readOnly=true;t.setAttribute('aria-label','설치 주소');copy.after(t);t.focus();t.select();try{if(document.execCommand('copy')){t.remove();status.textContent='설치 페이지 주소를 복사했습니다.';return;}}catch(_){}status.textContent='표시된 주소를 길게 눌러 직접 복사하세요.';}});
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});refresh();
})();
