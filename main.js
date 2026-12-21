const $=s=>document.querySelector(s)
const items={
winter:['HIBI · 눈 내리는 밤','웹','반응형 웹 · 계절 테마 · 사운드','hibi-winter.webp','오늘의 일진과 환율을 읽는 동안 달 앞으로 산타가 지나갑니다. AI로 만든 겨울 풍경 위에 눈과 조명을 코드로 더하고, 글자와 버튼이 있는 곳은 눈이 피해 가도록 했어요. 5초 미리보기는 무음입니다. 실제 사이트에서는 캐롤 세 곡을 듣거나 눈과 음악을 각각 끌 수 있어요.','hibi-winter.mp4','00:05'],
sales:['순매출 대시보드','웹','매출·환불 분석 · CSV 자동 집계','sales-preview.webp','매출 14,709,600원에서 환불을 빼면 얼마가 남을까요? 가상 거래 264건을 담은 CSV로 채널을 바꾸고, 환불이 큰 거래와 상품별 순매출을 확인하는 과정을 보여 드려요. 화면의 숫자는 시연용 데이터입니다.','sales-demo.mp4','00:40'],
trustflow:['HAE TrustFlow','비주얼','Codegeist 2026 출품작 · 브랜드 비주얼','trustflow.webp','어제 승인한 작업의 근거가 오늘 바뀌었다면 어디부터 다시 확인해야 할까요? Jira에서 바뀐 근거와 그 영향을 보여 주는 앱을 만들었습니다. 해태의 방패와 하늘을 떠받치는 아틀라스를 한 장면에 담은 AI 일러스트를 앱과 시연 영상의 대표 이미지로 사용했어요.'],
'ax-factory':['AX FACTORY — 첫날','비주얼','브랜드 콘셉트 포스터 · AI 이미지','ax-factory.png','부산항이 내려다보이는 작업실에서 한 사람이 그린 선이 빛나는 필름으로 이어집니다. 필름에는 제품 광고, 러닝 캠페인, 역학달력의 산수화와 소리의 파형을 담았습니다. 한 작업에서 얻은 영감이 다음 작업으로 이어지는 과정을 그린 AI 생성 포스터입니다.'],
moru:['MORU Forest Oil','영상','3D 제품 광고 · 화장품 · 무음','moru.webp','숲의 고요함을 한 방울에 담는다는 콘셉트로 만든 가상 브랜드의 10초 무음 광고입니다. 병과 뚜껑을 3D로 모델링하고, 유리 표면에 비치는 빛과 카메라 움직임에 맞춰 로고와 문구가 드러나도록 연출했습니다.','moru.mp4','00:10'],
'onde-tide':['ONDE 〈잔향〉','영상','향수 광고 · 세로형 숏폼','onde-tide.jpg','“파도는 사라져도 향은 남는다.” 가상의 향수 브랜드 ONDE를 위한 12초 콘셉트 광고입니다. AI로 만든 제품 이미지 두 장에 수중 기포와 유리 위 빛의 움직임을 더했습니다. 직접 만든 음악과 물방울 소리에 맞춰 편집하고, 마지막 컷을 첫 장면에 이어 반복 재생을 고려했습니다.','onde-tide.mp4','00:12'],
shortstudio:['HIBI Short Studio','영상','상품표로 만드는 세로 광고 · Windows','shortstudio.jpg','상품표 3행과 사진 3장을 Windows 프로그램으로 각각 6초 영상으로 변환했습니다. 첫 장면은 소개 문구, 두 번째 장면은 가격과 안내입니다. 세 결과물을 이어 붙이고 배경음을 연결한 시연으로, 가상 상품과 AI 기획 이미지를 사용했습니다.','shortstudio.mp4','00:18'],
linework:['Linework','웹','영문 생산·이익률 대시보드','', '가상 공장의 매출과 원가, 작업 시간을 바꿔 월별 이익률과 시간당 생산량을 확인해 보세요. 브라우저용 시연이며 실제 기업 데이터는 사용하지 않았습니다.'],
layout:['거실의 동선','영상','인테리어 · 정보형 숏폼','layout.jpg','같은 크기의 거실에서 가구 두 개를 옮긴 전후를 30초로 비교했습니다. 가상 평면도, 한글 자막과 모션, 배경음과 효과음을 직접 구성한 개인 작업입니다. 실사 촬영이나 인터뷰 음성을 사용하지 않았습니다.','layout.mp4','00:30'],
onde:['ONDE','비주얼','향수 캠페인 · 아트 디렉션','onde.webp','물의 굴절과 유리병의 선이 이어지도록 제품을 기울였습니다. 옅은 노란 향수와 차가운 물빛의 대비를 활용한 AI 제품 이미지입니다.'],
pulse:['PULSE','영상','키네틱 타이포그래피 · 사운드','pulse.jpg','120 BPM에 맞춰 글자와 고리의 회전을 설계했습니다. 수식으로 만든 입체 곡선과 직접 합성한 리듬을 2초 단위로 끊어 편집한 모션 실험입니다.','pulse.mp4','00:10'],
room:['오후의 방','비주얼','인테리어 · 공간 연출','room.webp','햇빛이 들어오는 방향을 따라 시선이 창에서 의자로 옮겨가도록 구성한 공간 콘텐츠용 AI 비주얼입니다. 재료의 질감과 오후의 긴 그림자를 중심으로 연출했습니다.'],
cake:['소복 케이크','영상','세로형 광고 · 일러스트 모션','cake.jpg','한 개의 가격에서 두 개의 주문 견적으로 이어지는 무음 숏폼입니다. 제품 일러스트, 가격 자막, 모션을 코드로 만들고 세로 화면에 맞춰 배치했습니다.','sobok-reel.mp4','00:12'],
margin:['Margin Lab','웹','판매 마진 계산 · 인터랙티브 웹','','판매가에서 원가, 판매 수수료, 배송비를 뺀 단순 기여이익을 계산합니다. 수수료는 원 단위에서 반올림하며 세금과 고정비는 제외합니다. 예시 숫자를 바꿔 보세요.'],
run:['After Dark','비주얼','스포츠 캠페인 · 키 비주얼','run.webp','부산의 밤바다를 배경으로 한 러닝 캠페인 콘셉트입니다. 왼쪽은 제목이 들어갈 공간으로 남기고, 주황색 재킷과 수평 빛줄기로 속도를 표현한 AI 이미지입니다.'],
order:['소복 주문서','웹','견적 자동화 · 모바일 주문서','','옵션별 금액과 상담 항목을 나눠 표시합니다. 주문 문구를 복사해 볼 수 있고, 실제 결제나 예약은 이루어지지 않습니다.'],
reel:['HIBI Showreel','영상','영상 편집 · 모션 · 사운드','run.webp','세 가지 AI 캠페인 스틸과 두 편의 모션 작업을 한 흐름으로 편집했습니다. 자체 합성한 소리가 포함됩니다.','reel.mp4','00:16']};

const theme=$('#theme');
function skin(light){
 document.documentElement.classList.toggle('light',light)
 theme.setAttribute('aria-label',light?'어두운 테마로 변경':'밝은 테마로 변경')
 try{localStorage.setItem('hibi-light',light?'1':'0')}catch{}
}
let light=false;try{light=localStorage.getItem('hibi-light')==='1'}catch{}
skin(light);theme.onclick=()=>skin(!document.documentElement.classList.contains('light'))
const dlg=$('#project'),inquiry=$('#inquiry')
const ids=['moru','onde-tide','pulse','winter','trustflow','room','linework','run','ax-factory','sales','onde','shortstudio','cake','layout','order','margin','reel']
const sceneList=[
 ['run','AFTER<br>DARK','스포츠 캠페인','부산의 밤을 달리다','부산의 밤바다를 달리는 주황색 재킷의 러너'],
 ['onde','ONDE','향수 캠페인','유리와 물빛 사이','푸른 물결 사이 빛을 받는 ONDE 향수병'],
 ['room','SLOW<br>LIGHT','공간 비주얼','햇살이 머무는 오후의 방','긴 그림자가 드리운 따뜻한 오후의 거실']
]
const arrow='<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>'
for(const id of ['#prev','#next','#work-prev','#work-next'])$(id).innerHTML=arrow
let current=0
function feature(n){
 current=(n+sceneList.length)%sceneList.length
 const [key,title,kind,caption,alt]=sceneList[current]
 const hero=$('.hero')
 hero.dataset.scene=key
 $('#scene').src=items[key][3]
 $('#scene').alt=alt
 $('h1').innerHTML=title
 $('#caption').innerHTML=kind+'<span></span>'+caption
 $('#num').textContent='0'+(current+1)
 $('.track div').style.transform='translateX('+current*100+'%)'
 Array.from($('#slides').children).forEach((btn,i)=>btn.setAttribute('aria-pressed',current===i))
 $('#view').onclick=()=>openWork(key)
}
sceneList.forEach(([key],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<img src="'+items[key][3]+'" fetchpriority="low" alt="'+items[key][0]+'">'
 b.onclick=()=>feature(i)
 $('#slides').append(b)
})
$('#prev').onclick=()=>feature(current-1)
$('#next').onclick=()=>feature(current+1)
feature(0)
$('.hero').addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();feature(current+(e.key==='ArrowLeft'?-1:1))}
})
let touch
$('.hero').addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true})
$('.hero').addEventListener('touchend',e=>{
 if(!touch)return
 const end=e.changedTouches[0],dx=end.clientX-touch.clientX,dy=end.clientY-touch.clientY
 if(Math.abs(dx)>54&&Math.abs(dx)>Math.abs(dy)*1.6)feature(current+(dx<0?1:-1))
 touch=null
},{passive:true})

let category='전체',expanded=false
const firstPage=6
const candidates=()=>ids.filter(key=>category==='전체'||items[key][1]===category)
function filterWorks(){
 const list=candidates()
 for(const btn of $('.filters').children)btn.setAttribute('aria-pressed',category===btn.textContent)
 for(const card of $('#projects').children){
  const i=list.indexOf(card.dataset.key)
  card.hidden=i<0||(category==='전체'&&!expanded&&i>=firstPage)
 }
 $('sup').textContent=list.length
 const more=$('#more')
 more.hidden=category!=='전체'
 more.setAttribute('aria-expanded',expanded)
 more.innerHTML=expanded?'대표작 6개만 보기 <span>↑</span>':'나머지 '+(ids.length-firstPage)+'개 더 보기 <span>＋</span>'
}
for(const filter of ['전체','영상','비주얼','웹']){
 const btn=document.createElement('button')
 btn.textContent=filter
 btn.onclick=()=>{category=filter;filterWorks()}
 $('.filters').append(btn)
}
for(const key of ids){
 const [title,kind,desc,pic,,video,duration]=items[key]
 const card=document.createElement('button')
 card.className='card'
 card.dataset.key=key
 card.setAttribute('aria-haspopup','dialog')
 const badge=video?'<i></i>'+duration:kind==='웹'?'직접 체험 ↗':''
 card.innerHTML='<div class="thumb '+key+'"><img loading="lazy" decoding="async" src="'+(pic||key+'.webp')+'" alt="">'+(badge?'<small>'+badge+'</small>':'')+'</div><b>'+title+'</b><em>'+desc+'</em>'
 card.onclick=()=>openWork(key)
 $('#projects').append(card)
}
$('#more').onclick=()=>{
 expanded=!expanded;filterWorks()
 if(expanded){
  const first=$('#projects').children[firstPage]
  first.focus({preventScroll:true})
  if(first.getBoundingClientRect().bottom>innerHeight)first.scrollIntoView({block:'start'})
 }
 else{
  $('.filters button').focus({preventScroll:true})
  $('#work').scrollIntoView()
 }
}
filterWorks()
const bg=new Audio(),play=$('#mPlay'),menu=$('#mMenu'),panel=$('#mPanel'),track=$('#track'),vol=$('#vol')
let wanted=false,blocked=false
bg.loop=true;bg.preload='none';bg.volume=.32
function music(){
 const running=wanted&&!blocked
 play.setAttribute('aria-pressed',running)
 play.setAttribute('aria-label',running?'배경음악 일시정지':'배경음악 재생')
 play.innerHTML=(running?'Ⅱ':'♫')+' <span>'+(running?track.selectedOptions[0].dataset.short||track.selectedOptions[0].text.split(' ')[0]:'Music')+'</span>'
 $('#mStatus').textContent=running?'한 곡 반복 재생 중':'재생 버튼을 눌러 주세요.'
 if(!running){bg.pause();return}
 if(!bg.getAttribute('src'))bg.src=track.value+'.mp3'
 bg.play().catch(err=>{if(err.name!=='AbortError'&&wanted&&!blocked){wanted=false;music();$('#mStatus').textContent='재생 버튼을 다시 눌러 주세요.'}})
}
play.onclick=()=>{wanted=!wanted;music()}
function options(show){panel.hidden=!show;menu.setAttribute('aria-expanded',show)}
menu.onclick=()=>options(panel.hidden)
document.addEventListener('click',e=>{if(!e.target.closest('.music'))options(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){options(false);menu.focus()}})
track.onchange=()=>{bg.src=track.value+'.mp3';music()}
vol.oninput=()=>bg.volume=Number(vol.value)/100
const address=$('#address').textContent
const inquiryIntro=$('#inquiry p').textContent
const tips={
 '웹':'자동화하고 싶은 일과 지금 쓰는 도구, 필요한 결과를 알려주세요. 예시 자료에서 개인 정보는 지워 주세요.',
 '영상':'게시할 곳과 영상 길이, 마감일을 알려주세요. 참고 영상이나 갖고 계신 사진이 있다면 함께 보내주세요.',
 '비주얼':'제품과 이미지를 사용할 곳, 원하는 분위기와 일정을 알려주세요. 참고할 이미지가 있으면 함께 보내주세요.'
}
const extras={
 winter:[['https://hibi89.pages.dev/','사이트 열기']],
 sales:[['sales-demo.mp4','시연 크게 보기']],
 trustflow:[['https://www.youtube.com/watch?v=qrVIldPMJK8','시연 영상'],['https://devpost.com/software/hae-trustflow','Devpost 출품작']],
 order:[['cake.html','전체 화면으로 보기']],
 linework:[['linework.html','전체 화면으로 보기']]
}
function calculator(){
 const c=$('.calc')
 c.innerHTML=['판매가 (원)','원가 (원)','수수료 (%)','배송비 (원)'].map((label,i)=>'<label>'+label+'<input type="number" inputmode="decimal" min="0" step="any" value="'+[32000,12500,5,3000][i]+'"></label>').join('')+'<output aria-live="polite"></output>'
 c.oninput=()=>{
  const [a,b,t,d]=[...c.querySelectorAll('input')].map(i=>i.valueAsNumber)
  const p=a-b-d-Math.round(a*t/100)
  c.querySelector('output').textContent=![a,b,d,p].every(Number.isSafeInteger)||a<=0||Math.min(b,t,d)<0||t>100?'가격은 원 단위로, 수수료는 0~100%로 입력해 주세요.':p.toLocaleString('ko-KR')+'원 · '+(p/a*100).toFixed(1)+'%'
 }
 c.oninput()
}
let sequence=ids,active=null
function renderWork(key){
 window.portfolioEvent?.('work',key)
 const [title,kind,desc,pic,info,video,duration]=items[key]
 active=key
 blocked=Boolean(video)
 music()
 $('#title').textContent=title
 $('#project-type').textContent=desc+(duration?'  /  '+duration:'')
 dlg.dataset.kind=kind
 const embed=key==='linework'||key==='order'
 dlg.classList.toggle('embedded',embed)
 const media=$('#media')
 media.innerHTML=embed?'<iframe title="'+title+'" src="'+(key==='linework'?'linework':'cake')+'.html"></iframe>':
  video?'<video controls playsinline muted poster="'+pic+'" src="'+video+'" aria-label="'+title+'"></video>':
  pic?'<img src="'+pic+'" alt="'+desc+'">':'<div class="calc"></div>'
 if(key==='margin')calculator()
 const details=$('#copy')
 details.innerHTML='<p>'+info+'</p><div class="related"></div><div class="project-links"><a href="#contact" class="pill" aria-haspopup="dialog">이런 작업 문의하기 <span>↗</span></a><button class="copy-url">작품 링크 복사</button></div>'
 const links=extras[key]||(!video&&pic?[[pic,'원본 크게 보기']]:[])
 for(const [href,label] of links){
  const a=document.createElement('a')
  Object.assign(a,{href,target:'_blank',rel:'noopener',textContent:label+' ↗'})
  $('.related').append(a)
 }
 $('.copy-url').onclick=e=>share(e.currentTarget,key)
 $('#position').textContent=String(sequence.indexOf(key)+1).padStart(2,'0')+'   /   '+String(sequence.length).padStart(2,'0')
 if(!dlg.open)dlg.showModal()
 if(key==='winter')$('#media video').loop=true
 if(video)$('#media video').play().catch(()=>{})
 dlg.scrollTop=0
}
function page(key,from=null){
 const hash='#'+key
 if(location.hash!==hash){
  const replace=dlg.open||inquiry.open
  const state={hibi:true,from}
  if(replace&&history.state?.hibi!==true)state.hibi=false
  history[replace?'replaceState':'pushState'](state,'',hash)
 }
 sync()
}
function openWork(key){
 if(!ids.includes(key))return
 sequence=candidates()
 if(!sequence.includes(key))sequence=ids
 page(key)
}
function browse(offset){
 const index=(sequence.indexOf(active)+offset+sequence.length)%sequence.length
 page(sequence[index])
}
$('#work-prev').onclick=()=>browse(-1)
$('#work-next').onclick=()=>browse(1)
dlg.addEventListener('keydown',e=>{
 if(e.target.closest('video,input,iframe'))return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();browse(e.key==='ArrowLeft'?-1:1)
 }
})
$('.close-project').onclick=()=>dlg.close()
$('#inquiry .close').onclick=()=>inquiry.close()
$('#copy-mail').onclick=async()=>{
 try{await navigator.clipboard.writeText(address);window.portfolioEvent?.('copy');$('#mail-status').textContent='이메일 주소를 복사했어요.'}
 catch{
  const range=document.createRange(),sel=getSelection()
  range.selectNodeContents($('#address'));sel.removeAllRanges();sel.addRange(range)
  $('#mail-status').textContent='위 주소를 선택했어요. 직접 복사해 주세요.'
 }
}
function restore(){
 if(history.state?.hibi)history.back()
 else history.replaceState(null,'',location.pathname+location.search)
}
inquiry.onclose=()=>{
 if(inquiry.open)return
 $('#mail-status').textContent=''
 if(location.hash==='#contact')restore()
}
dlg.onclose=()=>{
 if(dlg.open)return
 $('#media').replaceChildren()
 active=null;blocked=false;music()
 if(ids.includes(location.hash.slice(1)))restore()
}
function sync(){
 const key=location.hash.slice(1)
 if(key==='contact'){
  if(dlg.open)dlg.close()
  if(!inquiry.open){
   const from=history.state?.from,work=ids.includes(from)?items[from]:null
   $('#inquiry-title').textContent=work?work[0]+' 작업 문의':'작업 문의'
   $('#inquiry p').textContent=work?tips[work[1]]:inquiryIntro
   inquiry.showModal();window.portfolioEvent?.('inquiry')
  }
  return
 }
 if(inquiry.open)inquiry.close()
 if(ids.includes(key)){
  if(!sequence.includes(key))sequence=ids
  if(active!==key||!dlg.open)renderWork(key)
 }else if(dlg.open)dlg.close()
}
document.addEventListener('click',e=>{
 if(e.defaultPrevented||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return
 const a=e.target.closest('a[href^="#"]')
 if(!a)return
 const k=a.hash.slice(1)
 if(k==='contact'){e.preventDefault();page(k,active)}
 else if(ids.includes(k)){
  e.preventDefault()
  openWork(k)
  // Only an explicit request to play the showreel starts it with sound.
  if(k==='reel')$('#media video').muted=false
 }
})
async function share(btn,key=''){
 const url='https://hibi89.github.io/'+(key?'#'+key:'')
 try{
  await navigator.clipboard.writeText(url)
  btn.textContent='링크 복사 완료'
  setTimeout(()=>btn.textContent=key?'작품 링크 복사':'포트폴리오 링크 복사',1600)
 }catch{prompt('링크 복사',url)}
}
$('#share').onclick=e=>share(e.currentTarget)
window.addEventListener('hashchange',sync)
sync()

function headerTone(){
 const limit=$('.hero').clientHeight-$('.top').offsetHeight
 $('.top').classList.toggle('past',scrollY>Math.min(64,limit))
}
addEventListener('scroll',headerTone,{passive:true})
addEventListener('pageshow',headerTone)
headerTone()
