const items={
'onde-tide':['ONDE 〈잔향〉','영상','향수 광고 · 세로형 숏폼','onde-tide.jpg','“파도는 사라져도 향은 남는다.” 가상의 향수 브랜드 ONDE를 위한 12초 콘셉트 광고입니다. AI로 만든 제품 이미지 두 장에 수중 기포와 유리 위 빛의 움직임을 더했습니다. 직접 만든 음악과 물방울 소리에 맞춰 편집하고, 마지막 컷을 첫 장면에 이어 반복 재생을 고려했습니다.','onde-tide.mp4','00:12'],
shortstudio:['HIBI Short Studio','영상','상품표로 만드는 세로 광고 · Windows','shortstudio.jpg','상품표 3행과 사진 3장을 Windows 프로그램으로 각각 6초 영상으로 변환했습니다. 첫 장면은 소개 문구, 두 번째 장면은 가격과 안내입니다. 세 결과물을 이어 붙이고 배경음을 연결한 시연으로, 가상 상품과 AI 기획 이미지를 사용했습니다.','shortstudio.mp4','00:18'],
linework:['Linework','웹','영문 생산·이익률 대시보드','', '가상 공장의 매출과 원가, 작업 시간을 바꿔 월별 이익률과 시간당 생산량을 확인해 보세요. 브라우저용 시연이며 실제 기업 데이터는 사용하지 않았습니다.'],
layout:['거실의 동선','영상','인테리어 · 정보형 숏폼','layout.jpg','같은 크기의 거실에서 가구 두 개를 옮긴 전후를 30초로 비교했습니다. 가상 평면도, 한글 자막과 모션, 배경음과 효과음을 직접 구성한 개인 작업입니다. 실사 촬영이나 인터뷰 음성을 사용하지 않았습니다.','layout.mp4','00:30'],
onde:['ONDE','비주얼','향수 캠페인 · 아트 디렉션','onde.png','물의 굴절과 유리병의 선이 이어지도록 제품을 기울였습니다. 옅은 노란 향수와 차가운 물빛의 대비를 활용한 AI 제품 이미지입니다.'],
pulse:['PULSE','영상','키네틱 타이포그래피 · 사운드','pulse.jpg','120 BPM에 맞춰 글자와 고리의 회전을 설계했습니다. 수식으로 만든 입체 곡선과 직접 합성한 리듬을 2초 단위로 끊어 편집한 모션 실험입니다.','pulse.mp4','00:10'],
room:['오후의 방','비주얼','인테리어 · 공간 연출','room.png','햇빛이 들어오는 방향을 따라 시선이 창에서 의자로 옮겨가도록 구성한 공간 콘텐츠용 AI 비주얼입니다. 재료의 질감과 오후의 긴 그림자를 중심으로 연출했습니다.'],
cake:['소복 케이크','영상','세로형 광고 · 일러스트 모션','cake.jpg','한 개의 가격에서 두 개의 주문 견적으로 이어지는 무음 숏폼입니다. 제품 일러스트, 가격 자막, 모션을 코드로 만들고 세로 화면에 맞춰 배치했습니다.','sobok-reel.mp4','00:12'],
margin:['Margin Lab','웹','판매 마진 계산 · 인터랙티브 웹','','판매가에서 원가, 판매 수수료, 배송비를 뺀 단순 기여이익을 계산합니다. 수수료는 원 단위에서 반올림하며 세금과 고정비는 제외합니다. 예시 숫자를 바꿔 보세요.'],
run:['After Dark','비주얼','스포츠 캠페인 · 키 비주얼','run.png','부산의 밤바다를 배경으로 한 러닝 캠페인 콘셉트입니다. 왼쪽은 제목이 들어갈 공간으로 남기고, 주황색 재킷과 수평 빛줄기로 속도를 표현한 AI 이미지입니다.'],
order:['소복 주문서','웹','견적 자동화 · 모바일 주문서','','옵션별 금액과 상담 항목을 나눠 표시합니다. 주문 문구를 복사해 볼 수 있고, 실제 결제나 예약은 이루어지지 않습니다.'],
reel:['HIBI Showreel','영상','영상 편집 · 모션 · 사운드','run.png','세 가지 AI 캠페인 스틸과 두 편의 모션 작업을 한 흐름으로 편집했습니다. 자체 합성한 소리가 포함됩니다.','reel.mp4','00:16']};
const $=s=>document.querySelector(s),dlg=$('dialog'),ids=Object.keys(items);
for(const filter of ['전체','영상','비주얼','웹']){
 let btn=document.createElement('button');btn.textContent=filter;btn.setAttribute('aria-pressed',filter==='전체');
 btn.onclick=()=>{for(const b of $('.filters').children)b.setAttribute('aria-pressed',b===btn);for(const c of $('#projects').children)c.hidden=filter==='전체'?c.dataset.key==='reel':items[c.dataset.key][1]!==filter};$('.filters').append(btn)
}
for(const key of ids){
 const [title,kind,desc,pic,info,video,duration]=items[key],card=document.createElement('button');card.className='card';card.dataset.key=key;card.hidden=key==='reel';
 const art=key==='linework'?'<strong>Linework</strong><svg viewBox="0 0 500 220"><path fill="#93aaff" d="M10 220V150H70V220 M94 220V95H154V220 M178 220V65H238V220 M262 220V135H322V220 M346 220V75H406V220 M430 220V20H490V220"/></svg>':pic?'<img loading="lazy" src="'+pic+'" alt="">':key==='order'?'<strong>So Bok<br>Cake</strong>':'<strong>Margin Lab</strong><svg viewBox="0 0 500 220"><path d="M0 207L85 160L176 183L244 121L328 150L500 12" fill="none" stroke="#87bb20" stroke-width="13"/></svg>';
 card.innerHTML='<div class="thumb '+key+'">'+art+(video?'<i></i><small>'+duration+'</small>':kind==='웹'?'<small>직접 체험</small>':'')+'</div><b>'+title+'</b><em>'+desc+'</em>';card.onclick=()=>openWork(key);$('#projects').append(card)
}
function openWork(k){
 const [title,kind,desc,pic,info,video]=items[k];$('#title').textContent=title;
 $('#media').innerHTML=k==='linework'?'<iframe title="Linework" src="linework.html"></iframe>':video?'<video controls playsinline autoplay poster="'+pic+'" src="'+video+'"></video>':pic?'<img src="'+pic+'" alt="'+desc+'">':k==='order'?'<iframe title="소복 주문서" src="cake.html"></iframe>':'<div class="calc">'+['판매가 (원)','원가 (원)','수수료 (%)','배송비 (원)'].map((s,i)=>'<label>'+s+'<input type="number" min="0" step="any" value="'+[32000,12500,5,3000][i]+'"></label>').join('')+'<output aria-live="polite"></output></div>';
 $('#copy').innerHTML='<p>'+info+'</p><button onclick="share(this)">작품 링크 복사</button>';
 if(k==='linework')$('#copy').insertAdjacentHTML('beforeend','<a href="linework.html" target="_blank" rel="noopener">전체 화면으로 보기 ↗</a>');if(k==='margin'){const c=$('.calc');c.oninput=()=>{const [a,b,t,d]=[...c.querySelectorAll('input')].map(i=>i.valueAsNumber),p=a-b-d-Math.round(a*t/100);$('output').textContent=!Number.isFinite(p)||a<=0||Math.min(b,t,d)<0||t>100?'가격과 수수료를 확인해 주세요':p.toLocaleString('ko-KR')+'원 · '+(p/a*100).toFixed(1)+'%'};c.oninput()}
 if(!dlg.open)dlg.showModal();dlg.scrollTop=0;if(location.hash!=='#'+k)history.pushState({work:k},'','#'+k)
}
const inquiry=$('#inquiry'),address=$('#address').textContent;
$('#write-mail').href='mailto:'+address+'?subject='+encodeURIComponent('[HIBI] 작업 문의')+'&body='+encodeURIComponent('작업 내용\r\n\r\n희망 일정\r\n\r\n참고 자료 및 예산 (선택)\r\n');
$('#copy-mail').onclick=async()=>{
 try{await navigator.clipboard.writeText(address);$('#mail-status').textContent='이메일 주소를 복사했어요.'}
 catch{const range=document.createRange();range.selectNodeContents($('#address'));const sel=getSelection();sel.removeAllRanges();sel.addRange(range);$('#mail-status').textContent='위 주소를 선택했어요. 직접 복사해 주세요.'}
};
inquiry.onclose=()=>{if(location.hash==='#contact')history.replaceState(null,'',location.pathname+location.search);$('#mail-status').textContent=''};
inquiry.onclick=e=>{const r=inquiry.getBoundingClientRect();if(e.target===inquiry&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))inquiry.close()};
function sync(){const k=location.hash.slice(1);
 if(k==='contact'){if(dlg.open)dlg.close();if(!inquiry.open)inquiry.showModal();return}
 if(inquiry.open)inquiry.close();
if(ids.includes(k))openWork(k);else if(dlg.open)dlg.close()}
dlg.onclose=()=>{$('#media').replaceChildren();if(ids.includes(location.hash.slice(1)))history.replaceState(null,'',location.pathname)};
dlg.onclick=e=>{if(e.target===dlg&&e.clientY<dlg.getBoundingClientRect().top)dlg.close()};
async function share(btn){const url='https://hibi89.github.io'+(dlg.open?'/'+location.hash:'');try{await navigator.clipboard.writeText(url);btn.textContent='링크 복사 완료';setTimeout(()=>btn.textContent=btn.id?'포트폴리오 링크 복사':'작품 링크 복사',1600)}catch{prompt('링크 복사',url)}}
window.addEventListener('hashchange',sync);sync()


