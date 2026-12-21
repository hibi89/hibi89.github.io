(() => {
 const header=document.querySelector('.top')
 const nav=document.querySelector('#site-nav')
 const toggle=document.querySelector('#nav-toggle')
 const english=document.documentElement.lang==='en'
 const small=matchMedia('(max-width:960px)')
 function menu(open){
  header.classList.toggle('menu-open',open)
  toggle.setAttribute('aria-expanded',String(open))
  toggle.setAttribute('aria-label',english?(open?'Close menu':'Open menu'):(open?'메뉴 닫기':'메뉴 열기'))
  if(open)nav.querySelector('a').focus({preventScroll:true})
 }
 toggle.onclick=()=>menu(!header.classList.contains('menu-open'))
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&header.classList.contains('menu-open')){
   menu(false);toggle.focus()
  }
 })
 document.addEventListener('click',e=>{if(!toggle.contains(e.target))menu(false)})
 document.addEventListener('focusin',e=>{
  if(!nav.contains(e.target)&&e.target!==toggle&&header.classList.contains('menu-open'))menu(false)
 })
 small.addEventListener('change',()=>menu(false))
 window.addEventListener('pageshow',()=>menu(false))
 menu(false)
 const mail=document.querySelector('.foot-mail')
 let timer
 mail.onclick=async()=>{
  const address=document.getElementById('address').textContent
  try{
   await navigator.clipboard.writeText(address)
   window.portfolioEvent?.('copy')
   mail.textContent=english?'Email copied':'이메일 주소를 복사했어요'
   clearTimeout(timer)
   timer=setTimeout(()=>mail.textContent=address,1800)
  }catch{
   const range=document.createRange(),sel=getSelection()
   range.selectNodeContents(mail);sel.removeAllRanges();sel.addRange(range)
   prompt(english?'Copy this address':'이메일 주소를 복사해 주세요',address)
  }
 }
 for(const box of document.querySelectorAll('dialog')){
  box.addEventListener('click',e=>{
   if(e.target!==box)return
   const r=box.getBoundingClientRect()
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()
  })
 }
})()
