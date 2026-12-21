const $=s=>document.querySelector(s), params=new URLSearchParams(location.search),en=params.get('lang')==='en'
const t=(k,e)=>en?e:k
document.documentElement.lang=en?'en':'ko'
const base='https://hibi89.github.io/backend.html'+(en?'?lang=en':'')
function skin(v){document.documentElement.classList.toggle('light',v);$('#theme').textContent=v?'☾':'☼';$('#theme').ariaLabel=v?t('어둡게','Dark mode'):t('밝게','Light mode');try{localStorage.setItem('hibi-light',v?'1':'0')}catch{}}
let light=false;try{light=localStorage.getItem('hibi-light')==='1'}catch{}
skin(light);$('#theme').onclick=()=>skin(!document.documentElement.classList.contains('light'))
if(en){
 document.title='HIBI — AX Engineer'
 $('nav a[aria-current]').href='?lang=en';$('#lang').textContent='EN';$('#ask').textContent='Get in touch'
 $('#inquiry-title').textContent='Project inquiry';$('#inquiry p').textContent='Tell me what tools you use, what you repeat and the output you need. Please remove personal data from samples.'
 $('#copy-mail').textContent='Copy email';$('.alt').textContent='Contact on Kmong';$('.close').ariaLabel='Close'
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
if(en){
 document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset.en)
}
$('#homeB').textContent=t('영상·디자인 보기','Motion & design')
$('#workWith').textContent=t('업무 자동화 문의','Discuss your workflow')
$('#shareB').textContent=t('페이지 링크 복사','Copy page link')
let timer
async function copy(text){
 try{await navigator.clipboard.writeText(text);$('#message').textContent=t('복사했어요','Copied');clearTimeout(timer);timer=setTimeout(()=>$('#message').textContent='',1700)}
 catch{prompt(t('복사할 내용','Copy'),text)}
}
$('#shareB').onclick=()=>copy(base)
const dialog=$('#inquiry'),address=$('#address').textContent
const originalTitle=$('#inquiry-title').textContent,originalText=$('#inquiry p').textContent
function ask(item=''){
 window.portfolioEvent?.(item==='hire'?'hire':'inquiry',item==='hire'?'':item)
 $('#inquiry-title').textContent=originalTitle
 $('#inquiry p').textContent=originalText
 dialog.showModal()
}
$('#ask').onclick=()=>ask();$('#workWith').onclick=e=>{e.preventDefault();ask()}
$('.close').onclick=()=>dialog.close()
$('#copy-mail').onclick=async()=>{
 try{
  await navigator.clipboard.writeText(address);window.portfolioEvent?.('copy')
  $('#mail-status').textContent=t('이메일 주소를 복사했어요.','Email address copied.')
 }catch{
  const range=document.createRange(),selection=getSelection()
  range.selectNodeContents($('#address'))
  selection.removeAllRanges()
  selection.addRange(range)
  $('#mail-status').textContent=t('위 주소를 선택했어요. 직접 복사해 주세요.','Email selected. Please copy it manually.')
 }
}
dialog.onclose=()=>$('#mail-status').textContent=''

document.querySelectorAll('.consult').forEach((btn,i)=>btn.onclick=()=>ask(['sales','quote','rag','candles'][i]))
const historyRows=[
 ['2026.12','AutoML Studio',t('머신러닝 · 보고 자동화','Machine learning · Reporting'),
  t('표에서 예측 모델을 비교하고 독립 평가 결과를 편집 가능한 PPT 12장으로 정리합니다. 가상 자료로 만든 영문 보고서를 확인해 보세요.','I built a local model comparison tool that turns holdout results into an editable 12-slide presentation. Explore the synthetic example and download the deck.'),
  [[t('영문 사례와 PPT','Case study & slides'),'./automl-studio/']]],
 ['2026.12','Count Once',t('ON-AI · 물류 검증 시연','ON-AI · Logistics demo'),
  t('서명이 유효한 보고서에도 같은 상자가 두 번 잡힐 수 있어요. 가상 보고서 세 건의 일련번호를 대조해 중복된 상자를 찾고, 정정 전후의 수량을 보여 줍니다.','Even signed reports can count the same box twice. Compare serial numbers across three sample reports and see how correcting an overlap changes the total.'),
  [[t('시연 열기 · 영문','Try the demo'),'https://hibi89.github.io/count-once/']]],
 ['2026.12','TRI 504',t('AI 진로 탐색 도구','AI career exploration'),
  t('잘하는 일과 매일 하고 싶은 일을 구분하는 질문을 설계했습니다. 한 사람의 경험이 직업 비교 기준으로 바뀌는 과정을 실제 질문과 AI 답변으로 보여 줍니다.','Being good at a task and wanting to do it every day are different things. Follow a real example from the initial question to an AI prompt and a comparison of career paths.'),
  [[t('사례 보기','View example · KO'),'https://tri504.pages.dev/']]],
 ['2026.12','HAE TrustFlow',t('Atlassian Codegeist 2026 출품','Atlassian Codegeist 2026 entry'),
  t('Jira에서 승인 이후 바뀐 근거와 다시 확인할 항목을 구분하는 Forge 앱을 만들었습니다.','Built a Forge app that shows which evidence changed after a Jira approval and which checks need another look.'),
  [[t('시연 1:24','Demo 1:24'),'https://www.youtube.com/watch?v=qrVIldPMJK8'],['Devpost','https://devpost.com/software/hae-trustflow']]],
 ['2026.12','HIBI',t('웹 서비스 운영','Live web service'),
  t('환율과 암호화폐 시세를 한곳에서 볼 수 있게 연결하고, 외부 데이터 갱신에 실패하면 저장된 값을 표시하도록 구성했습니다.','Connected exchange rates and crypto prices in one site with saved data as a fallback when updates fail.'),
  [[t('서비스 열기','Visit site'),'https://hibi89.pages.dev/']]],
 ['2026.12',t('순매출 대시보드','Net sales dashboard'),t('업무 도구 제작','Reporting tool'),
  t('거래 CSV를 읽어 채널별 순매출과 환불 내역을 정리합니다. 가상 거래 264건으로 필터와 집계 과정을 시연했습니다.','Built a CSV dashboard for revenue and refunds by channel. The demo uses 264 fictional transactions.'),
  [[t('시연 0:40','Demo 0:40'),'./#sales']]],
 ['2026.11',t('코인 캔들 수집기','Crypto candle collector'),t('데이터 수집 도구 · 개발 검증','Data collection · Development tests'),
  t('업비트와 빗썸의 비트코인 원화 거래 데이터를 SQLite에 저장하고 CSV로 내보내는 도구를 만들었습니다. 두 거래소에서 소량 수집과 증분 저장을 확인했습니다.','Built a tool to save KRW-BTC candles from Upbit and Bithumb to SQLite and export CSV files. Verified small batches and incremental updates on both exchanges.'),
  [],false,'Windows Server 2022 · CI ✓'],
 ['2026.10',t('공백상권','Gongbaek Sanggwon'),t('공공데이터 분석','Public data analysis'),
  t('반경 1~5km 안의 점포 분포를 247개 업종별로 비교하고 Python과 n8n으로 PDF·엑셀 보고서를 만드는 과정을 자동화했습니다.','Automated PDF and Excel reports with Python and n8n to compare 247 business categories within a 1–5 km radius.'),
  [],true]
]
for(const [date,title,type,summary,links,cover,status] of historyRows){
 const row=document.createElement('li')
 row.innerHTML='<time datetime="'+date.replace('.','-')+'">'+date+'</time><div><small>'+type+'</small><h3>'+title+'</h3><p>'+summary+'</p></div><div class="visit"></div>'
 for(const [label,href] of links){
  const a=document.createElement('a')
  Object.assign(a,{href,target:'_blank',rel:'noopener',textContent:label+' ↗'})
  row.lastChild.append(a)
 }
 if(status){
  const badge=document.createElement('small')
  badge.textContent=status
  row.lastChild.append(badge)
 }
 if(cover){
  const btn=document.createElement('button')
  btn.className='cover-preview'
  btn.setAttribute('aria-label',t('공백상권 표지 크게 보기','Enlarge project cover'))
  btn.innerHTML='<img src="sanggwon.webp" alt=""><span aria-hidden="true">⤢</span>'
  btn.onclick=()=>$('#cover').showModal()
  row.lastChild.append(btn)
 }
 $('#timeline').append(row)
}
if(en)$('#cover img').alt='Store counts across 247 business categories within a 1–5 km radius'
$('#cover').onclick=e=>{if(e.target===$('#cover'))$('#cover').close()}
$('#hire').onclick=()=>{
 ask('hire')
 $('#inquiry-title').textContent=t('채용 제안','Job opportunity')
 $('#inquiry p').textContent=t('회사와 포지션, 담당 업무, 근무 형태를 알려주세요. 채용 공고 링크도 좋아요.','Please share the company, role, responsibilities and work arrangement. A job posting link is welcome.')
}
function deep(){
 if(location.hash==='#contact'&&!dialog.open)ask()
 if(location.hash==='#history')$('#history').scrollIntoView()
}
window.addEventListener('hashchange',deep)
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

deep()

const header=document.querySelector('.top')
function headerSize(){document.documentElement.style.setProperty('--header-h',header.offsetHeight+'px')}
headerSize()
new ResizeObserver(headerSize).observe(header)

// Fictional 5-minute bars. The chart and CSV share one data set.
function marketPreview(){
 const svg=$('#ohlc'), slider=$('#bar-index'), fmt=n=>n.toLocaleString('en-US')
 const closes=[24,31,27,36,44,38,41,33,29,20,25,22,31,43,39,52,64,58,67,72,61,56,47,52,48,60,65,62,76,87,79,71,78,73,80,84]
 const price=n=>96000000+n*10000
 const bars=closes.map((c,i)=>{
  const o=closes[i-1]??19, time=new Date((540+5*i)*60000).toISOString().slice(11,16)
  return {time,o,c,h:Math.max(c,o)+2+i*7%6,l:Math.min(c,o)-2-i*5%7,v:(20+Math.abs(c-o)*6+i*19%42)/10}
 })
 const csv=['time_kst,open_krw,high_krw,low_krw,close_krw,volume_btc',...bars.map(b=>[b.time,price(b.o),price(b.h),price(b.l),price(b.c),b.v.toFixed(1)].join(','))]
 $('#csv-example').href='data:text/csv;charset=utf-8,'+encodeURIComponent(csv.join('\r\n'))
 slider.ariaLabel=t('5분봉 선택','Select five-minute candle')
 let w,h,x,y,plotWidth,step
 function layout(){
  w=svg.clientWidth;h=svg.clientHeight
  if(!w||!h)return
  const narrow=w<360
  plotWidth=w-(narrow?59:83)
  step=plotWidth/bars.length
  slider.style.width=plotWidth+'px'
  x=i=>(i+.5)*step
  y=n=>10+(100-n)*(h-68)/100
  const grid='#28343b',text='#9caeb7',up='#41d8ac',down='#ff777f',fs=narrow?10:12
  let html=''
  const line=(a,b,c,d,col,extra='')=>'<path d="M'+a+' '+b+'L'+c+' '+d+'" stroke="'+col+'" '+extra+'/>'
  const label=(a,b,str,anchor='end')=>'<text x="'+a+'" y="'+b+'" text-anchor="'+anchor+'" fill="'+text+'" font-size="'+fs+'">'+str+'</text>'
  for(const n of [100,60,20]){
   html+=line(0,y(n),plotWidth,y(n),grid,'stroke-dasharray="3 4"')+label(w-2,y(n)+4,narrow?(price(n)/1e6).toFixed(2)+'M':fmt(price(n)))
  }
  for(const i of [0,12,24]){
   html+=line(x(i),7,x(i),h-22,grid)+label(x(i),h-4,bars[i].time,i?'middle':'start')
  }
  html+=label(plotWidth,h-4,'11:55')
  let ma=''
  bars.forEach(({o,c,h:hi,l,v},i)=>{
   const col=c>=o?up:down,bw=step*.65,left=x(i)-bw/2
   html+=line(x(i),y(hi),x(i),y(l),col,'stroke-width="1.25"')
   html+='<rect x="'+left+'" y="'+y(Math.max(c,o))+'" width="'+bw+'" height="'+Math.max(1.5,Math.abs(y(o)-y(c)))+'" rx=".8" fill="'+col+'"/>'
   html+='<rect x="'+left+'" y="'+(h-23-v*1.9)+'" width="'+bw+'" height="'+v*1.9+'" fill="'+col+'" opacity=".45"/>'
   if(i>=4)ma+=(i===4?'M':' L')+x(i)+' '+y(closes.slice(i-4,i+1).reduce((a,b)=>a+b)/5)
  })
  if(w>310)html+='<path d="'+ma+'" stroke="#f4c379" stroke-width="1.45" fill="none" stroke-linejoin="round"/>'
  svg.innerHTML=html+'<g id="cross"></g>'
  show(+slider.value)
 }
 function show(i){
  if(!step)return
  slider.value=i
  const b=bars[i],color=b.c>=b.o?'#63e7ba':'#ff9392'
  const delta=(price(b.c)/price(b.o)-1)*100
  const pct=(delta>=0?'+':'')+delta.toFixed(2)+'%'
  $('#cprice').textContent='₩ '+fmt(price(b.c))
  $('#cdelta').textContent=pct
  $('#cdelta').classList.toggle('minus',delta<0)
  $('#cvol').textContent=b.time+' · '+t('거래량 ','Vol. ')+b.v.toFixed(1)+' BTC'
  slider.setAttribute('aria-valuetext',b.time+' · '+fmt(price(b.c))+' KRW · '+pct+' · '+b.v+' BTC')
  const py=y(b.c),narrow=w<360,tag=narrow?(price(b.c)/1e6).toFixed(2)+'M':fmt(price(b.c))
  const tagWidth=w-plotWidth-3
  svg.querySelectorAll('text').forEach(el=>{el.style.visibility=Math.abs(+el.getAttribute('y')-4-py)<19?'hidden':'visible'})
  $('#cross').innerHTML='<path stroke="'+color+'" stroke-opacity=".65" stroke-dasharray="3 3" d="M0 '+py+'H'+plotWidth+' M'+x(i)+' 4V'+(h-22)+'"/><rect x="'+(plotWidth+3)+'" y="'+(py-10)+'" width="'+tagWidth+'" height="20" rx="4" fill="'+color+'"/><text x="'+(plotWidth+3+tagWidth/2)+'" y="'+(py+4)+'" text-anchor="middle" font-size="'+(narrow?10:12)+'" font-weight="bold" fill="#071a19">'+tag+'</text>'
 }
 function point(e){
  show(Math.min(35,Math.max(0,Math.floor((e.clientX-slider.getBoundingClientRect().left)/step))))
 }
 slider.oninput=()=>show(+slider.value)
 slider.onpointermove=point
 slider.onpointerdown=point
 slider.onclick=e=>{if(e.detail)point(e)}
 slider.onpointerleave=e=>{if(e.pointerType==='mouse'&&document.activeElement!==slider)show(35)}
 new ResizeObserver(layout).observe(svg)
 layout()
}
marketPreview()
