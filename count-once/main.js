import {Engine} from './runtime/index.js'
import {checkNetwork} from './plan.js'
import {publish,examine} from './audit.js'
const $=s=>document.getElementById(s)
const tabs=[...document.querySelectorAll('button[data-n]')]
const engine=new Engine({originUrl:new URL('./',location.href).href})
const story=[
 ['The overlap is hidden in the total.','Both A and B claim serials 37–60. Ask for the missing serials and a revised claim from B.'],
 ['24 more boxes add only 20.','The third supplier also claims 73–76. Those four are already on sheet B. We still need 97–100.'],
 ['Every box is here. The conflict remains.','The new sheet covers 77–100. The original 24 boxes still appear on two sheets. Ask B to release 37–60.'],
 ['One claim for every serial.','B now claims 61–76. No serial appears twice. A human can now compare the revised sheets with the physical delivery.']]
let state,bundle
const busy=value=>[...tabs,$('run')].forEach(b=>b.disabled=value)
function pick(i){
 const serial=state.slots[i]
 $('tip').textContent='Box '+String(i+1).padStart(3,'0')+'　·　'+(serial.length?'Claimed by '+serial.join(' and '):'No supplier has claimed this box.')
 Array.from($('cells').children).forEach((el,j)=>el.setAttribute('aria-pressed',String(j===i)))
}
async function show(n){
 busy(true);$('report').hidden=true
 try{
  state=await examine(bundle,n);publish(state)
  const {distinct,missing,duplicates,slots,total}=state
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(n===i)))
  $('headline').textContent=distinct+' distinct serials.'
  $('badge').textContent=missing||duplicates?'ON HOLD':'REVIEW'
  $('badge').className=missing||duplicates?'':'good'
  $('counts').innerHTML=[[total,'Claimed'],[duplicates,'Repeated'],[missing,'Missing']].map(([v,t])=>'<div><strong>'+v+'</strong><small>'+t+'</small></div>').join('')
  $('story').textContent=story[n][0];$('reason').textContent=story[n][1]
  $('cells').replaceChildren(...slots.map((ids,i)=>{
   const b=document.createElement('button')
   b.textContent=i+1;b.className=['missing','one','two'][ids.length]
   b.setAttribute('aria-label','Box '+(i+1)+' '+(ids.join(' and ')||'missing'))
   b.onclick=()=>pick(i);return b
  }))
  pick([36,72,59,60][n])
  $('sources').innerHTML=state.claims.map(c=>'<div class="source">Supplier '+c.issuer+' <small>'+(c.range?'Serials '+c.range.join('–'):'No allocation')+'</small><span>'+(c.range?c.range[1]-c.range[0]+1:0)+'</span></div>').join('')
  $('evidenceNote').textContent='✓ 3 demo signatures verified · revision '+(n+1)
  busy(false)
 }catch{publish(null);$('badge').textContent='UNVERIFIED';$('evidenceNote').textContent='Check failed. Try a current browser with Ed25519 support.'}
}
$('run').onclick=async()=>{
 busy(true);const r=$('report');r.hidden=false;r.textContent='Checking all three issuer sheets…'
 try{
  const evidence=await checkNetwork(engine)
  if(evidence.summary.distinct!==state.distinct||evidence.receipt.version!==state.revision||evidence.order.length!==4)throw Error()
  r.innerHTML='<h2>Reviewer → Auditor → Reviewer</h2><p>Auditor verified three sheets and counted '+state.distinct+' distinct serials. '+story[state.revision-1][1]+'</p><p>Reviewer checked the receipt. '+evidence.receipt.status+' · No transfer initiated.</p><p>Two roles · Three read-only tools · Fixed offline plan</p>'
 }catch{r.textContent='This run could not be verified. No decision was issued.'}
 finally{busy(false);r.focus({preventScroll:true});r.scrollIntoView({block:'nearest'})}
}
tabs.forEach((b,i)=>b.onclick=()=>show(i))
busy(true)
try{
 bundle=await (await fetch('./reports.json')).json()
 await engine.loadTop()
 await show(0)
}catch{$('evidenceNote').textContent='The agent network is unavailable. Refresh to retry.'}
