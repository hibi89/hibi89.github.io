(()=>{
 const api='https://hibi89.pages.dev/api/portfolio',ax=location.pathname.endsWith('/backend.html'),q=new URLSearchParams(location.search),en=ax&&q.get('lang')==='en'
 const host=(()=>{try{return new URL(document.referrer).hostname}catch{return ''}})()
 const refs={'gemini.google.com':'gemini','chatgpt.com':'chatgpt','chat.openai.com':'chatgpt','claude.ai':'claude','perplexity.ai':'perplexity','copilot.microsoft.com':'copilot','hibi89.pages.dev':'hibi','github.com':'github','linkedin.com':'linkedin','lnkd.in':'linkedin','google.com':'google','google.co.kr':'google','naver.com':'naver','bing.com':'bing','kmong.com':'kmong','wanted.co.kr':'wanted','saramin.co.kr':'saramin','jobkorea.co.kr':'jobkorea','freelancer.com':'freelancer','upwork.com':'upwork','youtube.com':'youtube','instagram.com':'instagram','threads.net':'threads','threads.com':'threads','kakao.com':'kakao'}
 const match=Object.keys(refs).find(h=>host===h||host.endsWith('.'+h))
 const tag=(q.get('utm_source')||'').toLowerCase()
 const source=Object.values(refs).includes(tag)?tag:refs[match]||(host&&host!==location.hostname?'other':'direct')
 const code=q.get('utm_campaign')||'',campaign=/^[a-z][a-z0-9_-]{0,23}$/.test(code)?code:''
 const bar=document.createElement('div')
 bar.className='pf-count'
 bar.innerHTML='<span>TODAY <b>—</b>　 TOTAL <b>—</b></span><details><summary>'+(en?'Page views · KST':'조회수 · 한국 시간')+'</summary><p>'+(en?'We count page views, source, campaign codes and clicks with a random browser ID. Details are kept for 180 days.':'무작위 브라우저 ID로 조회수, 유입 채널, 링크 코드와 버튼 클릭을 집계해요. 상세 기록은 최대 180일간 분석에 사용해요.')+' <button type="button"></button></p></details>'
 document.querySelector('footer').after(bar)
 const btn=bar.querySelector('button')
 const automatic=navigator.webdriver||/HeadlessChrome/i.test(navigator.userAgent)
 if(location.hash==='#hibi-review'){
  try{localStorage.pfSkip='1';localStorage.removeItem('pfId');history.replaceState(null,'',location.pathname+location.search)}catch{}
 }
 let off=true,id
 try{off=automatic||localStorage.pfSkip==='1'||navigator.globalPrivacyControl===true
 if(!off){id=localStorage.pfId||crypto.randomUUID();localStorage.pfId=id}}catch{off=true}
 function label(){bar.querySelector('summary').textContent=(en?'Page views · KST':'조회수 · 한국 시간')+(off?(en?' · Excluded':' · 집계 제외 중'):'');btn.textContent=off?(en?'Enable analytics':'집계 허용'):(en?'Opt out':'이 브라우저 제외')}
 label()
 btn.onclick=()=>{try{if(automatic||navigator.globalPrivacyControl)throw Error()
 localStorage.pfSkip=off?'0':'1';if(!off)localStorage.removeItem('pfId');location.reload()}catch{btn.textContent=en?'Browser privacy settings apply':'브라우저 보호 설정 적용 중'}}
 const opts={credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}
 const send=(action,item='')=>fetch(api,{...opts,method:'POST',body:JSON.stringify({id,page:ax?'ax':'design',source,campaign,action,item})})
 const ready=(off?fetch(api,opts):send('view')).then(async res=>{
 if(!res.ok)return false
 const d=await res.json()
 bar.querySelectorAll('b').forEach((el,i)=>el.textContent=Number(i?d.total:d.today).toLocaleString('en-US'))
 return !off
 }).catch(()=>false)
 window.portfolioEvent=(action,item)=>ready.then(ok=>ok&&localStorage.pfSkip!=='1'&&send(action,item)).catch(()=>{})
 document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a)return
 const action=a.id==='csv-example'?'csv':a.protocol==='mailto:'?'mail':a.hostname==='kmong.com'?'kmong':a.hostname==='github.com'?'github':''
 if(action)window.portfolioEvent(action)
 },true)
})()
