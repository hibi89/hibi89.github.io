const $=s=>document.querySelector(s), params=new URLSearchParams(location.search),en=params.get('lang')==='en'
const t=(k,e)=>en?e:k
document.documentElement.lang=en?'en':'ko'
const base='https://hibi89.github.io/backend.html'+(en?'?lang=en':'')
function skin(v){document.documentElement.classList.toggle('light',v);$('#theme').textContent=v?'☾':'☼';$('#theme').ariaLabel=v?t('어둡게','Dark mode'):t('밝게','Light mode');try{localStorage.setItem('hibi-light',v?'1':'0')}catch{}}
let light=false;try{light=localStorage.getItem('hibi-light')==='1'}catch{}
skin(light);$('#theme').onclick=()=>skin(!document.documentElement.classList.contains('light'))
if(en){
 document.title='HIBI — AX Engineer'
 document.querySelectorAll('nav a').forEach((a,i)=>a.textContent=['Design','AX Engineer','History'][i])
 $('nav a:nth-child(2)').href='?lang=en';$('#lang').textContent='EN';$('#ask').textContent='Get in touch'
 $('#inquiry-title').textContent='Project inquiry';$('#inquiry p').textContent='Tell me what tools you use, what you repeat and the output you need. Please remove personal data from samples.'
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
if(en){
 document.querySelectorAll('[data-en]').forEach(el=>el.textContent=el.dataset.en)
 $('.ledger').ariaLabel='Net sales after refunds, using sample data'
 $('.inbox').ariaLabel='Sample AI extraction of order details from a customer inquiry'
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
function ask(name='AX Engineer'){
 const body=t('반복하는 업무\n현재 사용하는 도구\n희망 일정\n','Desired outcome\nCurrent tools\nTimeline\n')
 $('#write-mail').href='mailto:'+address+'?subject='+encodeURIComponent('[HIBI] '+name)+'&body='+encodeURIComponent(body)
 dialog.showModal()
}
$('#ask').onclick=()=>ask();$('#workWith').onclick=e=>{e.preventDefault();ask()}
$('.close').onclick=()=>dialog.close()
$('#copy-mail').onclick=async()=>{await copy(address);$('#mail-status').textContent=$('#message').textContent}
dialog.onclose=()=>$('#mail-status').textContent=''

document.querySelectorAll('.consult').forEach(btn=>btn.onclick=()=>ask(btn.closest('article').querySelector('h3').textContent))
const historyRows=[
 ['2026.12','HAE TrustFlow',t('Atlassian Codegeist 2026 출품','Atlassian Codegeist 2026 entry'),
  t('Jira에서 승인 이후 바뀐 근거와 다시 확인할 항목을 구분하는 Forge 앱을 만들었습니다.','Built a Forge app that shows which evidence changed after a Jira approval and which checks need another look.'),
  [[t('시연 1:24','Demo 1:24'),'https://www.youtube.com/watch?v=qrVIldPMJK8'],['Devpost','https://devpost.com/software/hae-trustflow']]],
 ['2026.12','HIBI',t('웹 서비스 운영','Live web service'),
  t('환율과 암호화폐 시세를 한곳에서 볼 수 있게 연결하고, 외부 데이터 갱신에 실패하면 저장된 값을 표시하도록 구성했습니다.','Connected exchange rates and crypto prices in one site with saved data as a fallback when updates fail.'),
  [[t('서비스 열기','Visit site'),'https://hibi89.pages.dev/']]],
 ['2026.12',t('순매출 대시보드','Net sales dashboard'),t('업무 도구 제작','Reporting tool'),
  t('거래 CSV를 읽어 채널별 순매출과 환불 내역을 정리합니다. 가상 거래 264건으로 필터와 집계 과정을 시연했습니다.','Built a CSV dashboard for revenue and refunds by channel. The demo uses 264 fictional transactions.'),
  [[t('시연 0:40','Demo 0:40'),'./#sales']]],
 ['2026.10',t('공백상권','Gongbaek Sanggwon'),t('공공데이터 분석','Public data analysis'),
  t('반경 1~5km 안의 점포 분포를 247개 업종별로 비교하고 Python과 n8n으로 PDF·엑셀 보고서를 만드는 과정을 자동화했습니다.','Automated PDF and Excel reports with Python and n8n to compare 247 business categories within a 1–5 km radius.'),
  [['GitHub','https://github.com/hibi89/gongbaek-sanggwon']]]
]
for(const [date,title,type,summary,links] of historyRows){
 const row=document.createElement('li')
 row.innerHTML='<time datetime="'+date.replace('.','-')+'">'+date+'</time><div><small>'+type+'</small><h3>'+title+'</h3><p>'+summary+'</p></div><div class="visit"></div>'
 for(const [label,href] of links){
  const a=document.createElement('a')
  Object.assign(a,{href,target:'_blank',rel:'noopener',textContent:label+' ↗'})
  row.lastChild.append(a)
 }
 $('#timeline').append(row)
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
