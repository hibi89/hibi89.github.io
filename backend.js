const $=s=>document.querySelector(s), params=new URLSearchParams(location.search),en=params.get('lang')==='en'
const t=(k,e)=>en?e:k
document.documentElement.lang=en?'en':'ko'
const base='https://hibi89.github.io/backend.html'+(en?'?lang=en':'')
const C=[t('전체','All'),t('자동화','Automation'),t('API·DB','API & DB'),t('AI·음성','AI & Audio'),t('데이터','Data'),t('시스템','Systems')]
const projects=[
 ['webhook',1,'n8n Reliability Lab','n8n PostgreSQL Docker',
 t('같은 요청이 두 번 와도 한 번만 처리','Preventing duplicate webhook calls'),
 t('요청 접수|필수 필드 검사|요청 ID 등록|외부 API|결과 기록','Webhook|Validate|Claim ID|External API|Log result'),
 t('예약이나 주문을 연동할 때 재전송된 요청이 외부 작업을 다시 실행할 수 있습니다. PostgreSQL에 요청 ID를 먼저 등록하고 새 요청만 다음 단계로 보냅니다.','Repeated deliveries can trigger the same downstream action twice. A PostgreSQL unique key lets only the first request proceed to the external API.'),
 t('Docker 기반 로컬 실험입니다. 입력 누락, 중복 ID, 외부 연결 실패를 구분하고 실패 내역을 남깁니다. 아래 데모는 이 흐름을 브라우저에서 재현합니다.','Local Docker lab covering missing fields, duplicate IDs and transport failures. The interactive example below simulates those branches in the browser.'),
 [['GitHub','https://github.com/hibi89/self-hosted-n8n-reliability-lab'],[t('처리 시연','Try simulation'),'#lab']]],
 ['profiles',2,'Yeokhak Calendar','TypeScript Workers D1',
 t('내 계정에 저장한 정보만 조회·삭제','Keeping saved profiles private to each account'),
 t('로그인 확인|입력 검증|소유자 확인|저장 및 조회','Authenticate|Validate|Check ownership|Store & retrieve'),
 t('여러 가족 정보를 보관하는 달력입니다. 로그인한 계정과 저장된 정보의 소유자가 일치하는지 확인하고, 저장 한도와 잘못된 날짜를 처리합니다.','A calendar with multiple family profiles. Profile access is scoped to the signed-in owner, with date validation and a limit on saved records.'),
 t('배포된 개인 프로젝트입니다. 테스트용 SQLite에서 계정 간 접근 차단, 삭제 권한, 50개 저장 한도, 조회수 중복 방지를 검증했습니다. 실계정 간 동기화는 별도 확인이 필요합니다.','Deployed personal project. In-memory SQLite tests cover account separation, deletion permissions, the 50-profile limit and deduplicated views. Live cross-device sync remains unverified.'),
 [[t('달력 열기','Open calendar'),'https://yeokhak-calendar-hibi.godls5898.chatgpt.site/']]],
 ['voice',3,'HIBI Voice','Python FFmpeg Whisper',
 t('긴 외국어 영상의 한국어 더빙 준비','Preparing Korean dubbing for long recordings'),
 t('영상 분할|음성 인식|번역|음성 합성|길이 검사','Segment|Transcribe|Translate|Synthesize|Check timing'),
 t('긴 파일을 구간별로 나눠 음성을 인식하고, 번역한 문장을 합성해 원본 구간 안에 들어오는지 검사합니다. 발음과 길이를 다시 확인할 부분을 찾는 편집 도구입니다.','A local editing tool segments recordings, transcribes and translates speech, then checks whether synthesized Korean lines fit the available time.'),
 t('Windows용 시제품입니다. 반복 대화에서 인식 오류가 있어 원문 대조가 필요합니다. 처리 시간은 기기와 영상 길이에 따라 달라집니다.','Windows prototype. Repeated dialogue can produce transcription errors and needs human review. Processing time depends on hardware and length.'),[]],
 ['reference',4,'HIBI Reference','FastAPI SQLite FFmpeg',
 t('흩어진 작업 자료를 검색 가능한 보관소로','Turning scattered media into a searchable library'),
 t('파일 등록|중복 확인|미리보기 생성|태그 검색|피드백','Import|Deduplicate|Preview|Search|Feedback'),
 t('같은 영상의 서로 다른 구간을 별도 자료로 저장합니다. 파일 해시와 구간을 조합해 중복을 확인하고 색상·태그·이전 선택 이력으로 관련 자료를 찾습니다.','Different clips from the same file remain distinct. Content hashes and timestamps detect duplicates. Tags, color and selection history help rank related references.'),
 t('내부에서 사용하는 로컬 도구입니다. 임시 데이터베이스에서 음성 구간 추출과 재생, 검수 결과 변경에 따른 추천 제외를 시험했습니다.','Internal local tool. Tests with temporary databases covered audio clipping and playback, plus removing downgraded items from recommendations.'),[]],
 ['diagnostics',5,'PC Care','PowerShell JSON Node.js',
 t('PC 점검 기록을 수리 상담용 보고서로','Converting Windows events into service reports'),
 t('기록 수집|누락 확인|위험 신호 분류|상담서 출력','Collect|Check gaps|Classify|Print report'),
 t('저장장치와 시스템 기록을 읽고 확인한 사실과 읽지 못한 항목을 구분합니다. 점검 결과를 로컬 HTML과 JSON으로 남기고 고객 상담용으로 인쇄할 수 있습니다.','Storage and system observations are separated from unavailable readings. The tool writes local HTML and JSON reports and prepares a printable consultation sheet.'),
 t('개발 중인 진단 도구입니다. 모의 데이터로 위험 신호와 수집 실패를 구분하고, 상담·이력·QR 관련 테스트 81개를 통과했습니다. 실제 고장 원인이나 수리 성공을 보장하지 않습니다.','Diagnostic prototype. Synthetic cases distinguish warnings from missing data. 81 selected tests passed for consultation, history and QR behavior. Real-device fault diagnosis remains unverified.'),[]]
]
function skin(v){document.documentElement.classList.toggle('light',v);$('#theme').textContent=v?'☾':'☼';$('#theme').ariaLabel=v?t('어둡게','Dark mode'):t('밝게','Light mode');try{localStorage.setItem('hibi-light',v?'1':'0')}catch{}}
let light=false;try{light=localStorage.getItem('hibi-light')==='1'}catch{}
skin(light);$('#theme').onclick=()=>skin(!document.documentElement.classList.contains('light'))
if(en){
 document.title='HIBI — Backend Engineering'
 document.querySelectorAll('nav a').forEach((a,i)=>a.textContent=['Design','Backend','Projects','Demo'][i])
 $('nav a:nth-child(2)').href='?lang=en';$('#lang').textContent='EN';$('#ask').textContent='Get in touch'
 $('#inquiry-title').textContent='Project inquiry';$('#inquiry p').textContent='Tell me about your current workflow, the change you need and your timeline.'
 $('#copy-mail').textContent='Copy email';$('#write-mail').textContent='Write email';$('.alt').textContent='Contact on Kmong';$('.close').ariaLabel='Close'
}
const langButton=$('#lang'),languages=$('#languages'),langBox=$('.language')
langButton.setAttribute('aria-label',t('언어 선택 · 한국어','Select language · English'))
const options=[...languages.querySelectorAll('a')]
options[en?1:0].setAttribute('aria-current','true')
function languageMenu(open){
 languages.hidden=!open
 langButton.setAttribute('aria-expanded',String(open))
}
langButton.onclick=()=>languageMenu(languages.hidden)
langBox.addEventListener('keydown',e=>{
 if(e.key==='Escape'){languageMenu(false);langButton.focus()}
 if(e.key==='ArrowDown'||e.key==='ArrowUp'){
  e.preventDefault()
  languageMenu(true)
  const i=options.indexOf(document.activeElement)
  options[i<0?(e.key==='ArrowDown'?0:1):1-i].focus({preventScroll:true})
 }
})
document.addEventListener('click',e=>{if(!langBox.contains(e.target))languageMenu(false)})
langBox.addEventListener('focusout',e=>{if(!langBox.contains(e.relatedTarget))languageMenu(false)})
options.forEach(a=>a.addEventListener('click',e=>{
 languageMenu(false)
 if(a.hasAttribute('aria-current')){
  e.preventDefault()
  history.replaceState(null,'',a.href)
  window.scrollTo({top:0,behavior:'instant'})
  langButton.focus({preventScroll:true})
 }
}))
window.addEventListener('pageshow',()=>languageMenu(false))
$('#tagline').textContent=t('반복 업무를 자동화하고, 여러 곳에 흩어진 데이터를 연결합니다. 실제 구현한 다섯 가지 사례를 살펴보세요.','I build APIs, automated workflows and data tools. Explore five projects, how they work and what I tested.')
$('#homeB').textContent=t('영상·디자인 보기','Motion & design')
$('#workWith').textContent=t('백엔드 개발 문의','Discuss a project')
$('#browse').textContent=t('개발 사례 보기','View projects')
$('#shareB').textContent=t('백엔드 링크 복사','Copy page link')
let timer
async function copy(text){
 try{await navigator.clipboard.writeText(text);$('#message').textContent=t('복사했어요','Copied');clearTimeout(timer);timer=setTimeout(()=>$('#message').textContent='',1700)}
 catch{prompt(t('복사할 내용','Copy'),text)}
}
$('#shareB').onclick=()=>copy(base)
const dialog=$('#inquiry'),address=$('#address').textContent
function ask(name='Backend'){
 const body=t('필요한 기능\n현재 사용하는 도구\n희망 일정\n','Desired outcome\nCurrent tools\nTimeline\n')
 $('#write-mail').href='mailto:'+address+'?subject='+encodeURIComponent('[HIBI] '+name)+'&body='+encodeURIComponent(body)
 dialog.showModal()
}
$('#ask').onclick=()=>ask();$('#workWith').onclick=e=>{e.preventDefault();ask()}
$('.close').onclick=()=>dialog.close()
$('#copy-mail').onclick=async()=>{await copy(address);$('#mail-status').textContent=$('#message').textContent}
dialog.onclose=()=>$('#mail-status').textContent=''
function category(i){
 document.querySelectorAll('.filters button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 document.querySelectorAll('details').forEach((d,j)=>{d.hidden=!!i&&projects[j][1]!==i;d.open=i? !d.hidden:j===0})
 $('sup').textContent=i?'01':'05'
}
C.forEach((c,i)=>{let b=document.createElement('button');b.textContent=c;b.onclick=()=>{history.replaceState(null,'','#cases');category(i)};$('#categories').append(b)})
for(const [id,kind,name,stack,title,steps,desc,proof,links] of projects){
 const d=document.createElement('details');d.id=id
 d.innerHTML='<summary><span class="cat">'+C[kind]+'</span><div><h3>'+title+'</h3><small>'+name+'</small></div><div class="stack">'+stack.split(' ').map(s=>'<span>'+s+'</span>').join('')+'</div></summary><div class="sheet"><div class="paths">'+steps.split('|').join('<b>→</b>')+'</div><div><span class="kicker">'+t('구현 방식','APPROACH')+'</span><p>'+desc+'</p></div><div><span class="kicker">'+t('검증 범위','VALIDATION')+'</span><p>'+proof+'</p></div><div class="refbar">'+links.map(([l,u])=>'<a href="'+u+'" '+(u.startsWith('https')?'target="_blank" rel="noopener"':'')+'>'+l+'</a>').join('')+'<button>'+t('사례 링크 복사','Copy case link')+'</button><button class="ask">'+t('비슷한 작업 문의','Discuss similar work')+'</button></div></div>'
 d.querySelector('button').onclick=()=>copy(base+'#'+id)
 d.querySelector('.ask').onclick=()=>ask(name)
 $('#list').append(d)
}
function deep(){
 let id=location.hash.slice(1)
 if(projects.some(r=>r[0]===id)){category(0);document.querySelectorAll('details').forEach(d=>d.open=d.id===id);document.getElementById(id).scrollIntoView()}
 if(id==='contact'&&!dialog.open)ask()
}
category(0);deep();addEventListener('hashchange',deep)
$('#demoTitle').textContent=t('요청이 두 번 들어오면 어떻게 될까요?','What happens if a request arrives twice?')
$('#demoIntro').textContent=t('같은 요청 ID로 네 가지 상황을 비교해 보세요. 실제 서버에 전송하지 않는 브라우저 모의 시연입니다.','Compare four scenarios for the same request ID. This browser simulation sends no requests to a server.')
const modes=[
 [t('첫 요청','New'),200,'success',t('새 ID를 등록하고 외부 API를 호출한 뒤 결과를 기록합니다.','Claim the ID, call the external API and log the result.')],
 [t('중복 요청','Duplicate'),200,'duplicate',t('이미 등록된 ID입니다. 외부 API를 다시 호출하지 않습니다.','The ID exists. No second external call is made.')],
 [t('입력 누락','Missing field'),400,'invalid',t('필수 항목인 query가 없어서 ID 등록 전에 멈춥니다.','The query field is missing. No ID is claimed.')],
 [t('연결 실패','Network error'),502,'error',t('외부 연결을 총 세 번 시도한 뒤 실패 내역을 남깁니다.','The external connection failed after three attempts. The failure is logged.')]
]
function run(j){
 const [,code,status,txt]=modes[j]
 $('#payload').textContent=JSON.stringify({request_id:'req-001',user_id:'user-1001',query:j===2?undefined:'normal test'},null,2)
 $('#response').textContent='HTTP '+code+'  /  '+status
 $('#response').classList.toggle('bad',code>399);$('#explain').textContent=txt
 Array.from($('#modes').children).forEach((b,i)=>b.setAttribute('aria-pressed',i===j))
}
modes.forEach(([l],i)=>{let b=document.createElement('button');b.textContent=l;b.onclick=()=>run(i);$('#modes').append(b)});run(0)

const art=$('.art')
let wires='',plates=''
for(let r of [0,1,2,3]){
 let line=''
 for(let i=0;i<8;i++){
  const y=10+i*22,x=190+i*15
  line+='<path d="M'+x+' '+y+'l95 55h78l105 61"/><circle cx="'+x+'" cy="'+y+'" r="2.2" fill="#acfc42"/>'
 }
 wires+='<g transform="translate(375,250) scale('+(r%2?-1:1)+','+(r>1?-1:1)+')">'+line+'</g>'
}
for(let j=3;j>=0;j--){
 let ticks=''
 for(let i=0;i<29;i++)ticks+='<path d="M'+(18+i*5)+' '+(8+(18+i*5)*.52)+'v8" stroke="'+(j===1?'#537914':'#96b59a')+'" opacity=".6"/>'
 plates+='<g transform="translate(375,'+(190+j*57)+')"><path d="M-200 0V18Q-200 23 -190 28L-15 119Q0 127 15 119L190 28Q200 23 200 18V0Z" fill="'+(j===1?'url(#hi)':'url(#side)')+'" stroke="#bbf497" stroke-opacity=".5"/><path d="M-192 -7L-15 -99Q0 -107 15 -99L192 -7Q208 0 192 8L15 100Q0 108 -15 100L-192 8Q-208 0 -192 -7Z" fill="'+(j===1?'url(#hi)':'url(#top)')+'" stroke="'+(j===0?'#cfefbe':'#85ac83')+'" stroke-width="1.3"/><g transform="scale(1 .52) rotate(45)"><rect x="-128" y="-128" width="256" height="256" rx="10" fill="url(#net)" stroke="#ddffaa" stroke-opacity=".39"/></g><g transform="translate(-181,15)">'+ticks+'</g><g fill="'+(j===1?'#284900':'#caff61')+'"><circle cx="137" cy="44" r="3"/><circle cx="149" cy="38" r="3"/><circle cx="161" cy="32" r="3"/></g></g>'
}
art.innerHTML='<svg viewBox="0 0 750 550" fill="none"><defs><linearGradient id="top" x2=".85" y2="1"><stop stop-color="#779778"/><stop offset=".42" stop-color="#263f34"/><stop offset=".8" stop-color="#0c1515"/><stop offset="1" stop-color="#355139"/></linearGradient><linearGradient id="side"><stop stop-color="#395746"/><stop offset=".46" stop-color="#14201b"/><stop offset=".5" stop-color="#34493c"/><stop offset=".55" stop-color="#0a130e"/><stop offset="1" stop-color="#283b2a"/></linearGradient><linearGradient id="hi"><stop stop-color="#74b011"/><stop offset=".5" stop-color="#e2ff8a"/><stop offset="1" stop-color="#91ea1f"/></linearGradient><pattern id="net" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 16V0H16" stroke="#c7f4c4" opacity=".26"/></pattern><filter id="blur"><feGaussianBlur stdDeviation="23"/></filter></defs><g stroke="#91bb83" opacity=".35">'+wires+'</g><ellipse cx="375" cy="308" rx="210" ry="94" fill="#a2ff20" opacity=".28" filter="url(#blur)"/>'+plates+'<g transform="translate(375 190) scale(1 .52) rotate(-30)" stroke="#c4fe43" stroke-width="23"><path d="M0 -74V74M-74 0H74M-52 -52L52 52M-52 52L52 -52"/></g></svg>'
