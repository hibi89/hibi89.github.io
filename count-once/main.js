import {Engine} from './runtime/index.js'
import {checkNetwork} from './plan.js?v=04'
import {secondReview,safetyChecks} from './peer-check.js'
import {publish,examine} from './audit.js'
const $=s=>document.getElementById(s)
const tabs=[...document.querySelectorAll('button[data-n]')]
const engine=new Engine({originUrl:new URL('./',location.href).href})
const story=[
 ['The overlap is hidden in the total.','Both A and B claim serials 37–60. Ask for the missing serials and a revised claim from B.'],
 ['24 more boxes add only 20.','The third supplier also claims 73–76. Those four are already on sheet B. We still need 97–100.'],
 ['Every box is here. The conflict remains.','The new sheet covers 77–100. The original 24 boxes still appear on two sheets. Ask B to release 37–60.'],
 ['One claim for every serial.','B now claims 61–76. No serial appears twice. A human can now compare the revised sheets with the physical delivery.']]
const trials=[[100,'HOLD',100,'HOLD'],[96,'HOLD',99,'HOLD'],[100,'HOLD',100,'CLEAR'],[100,'CLEAR',100,'CLEAR']]
let state,bundle,selected
const busy=value=>[...tabs,$('run'),$('question'),...$('cells').children].forEach(b=>b.disabled=value)
$('question').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('run').click()}
$('question').oninput=()=>{$('report').hidden=true}
$('checks').onclick=async()=>{
 try{$('checkResult').textContent='Blocked as expected · '+(await safetyChecks(engine)).join(' · ')}
 catch(e){$('checkResult').textContent='Could not verify every safeguard. '+e.message}
}
function pick(i){
 selected=i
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
   b.onclick=()=>{pick(i);$('report').hidden=true};return b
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
  const question=$('question').value.trim()
  const nums=question.match(/\d+/g)||[]
  if(nums.length){
   if(nums.length!==1||!/(?:box|serial|number)\s*#?\s*\d+\b/i.test(question)||/[.\-]\d/.test(question)||Number(nums[0])<1||Number(nums[0])>100)throw Error('INVALID_BOX')
   pick(Number(nums[0])-1)
  }
  const evidence=await checkNetwork(engine,question)
  if(evidence.summary.distinct!==state.distinct||evidence.receipt.version!==state.revision||evidence.order.length!==4)throw Error()
  const {distinct,duplicates,missing,claimed}=evidence.summary
  const reports=evidence.reports
  const serial=selected+1
  const owners=reports.filter(c=>c.range&&serial>=c.range[0]&&serial<=c.range[1]).map(c=>c.issuer)
  if(reports.length!==3||claimed!==state.total||duplicates!==state.duplicates||missing!==state.missing||
     owners.join()!==state.slots[selected].join()||evidence.receipt.status!==(missing||duplicates?'HELD':'READY FOR HUMAN REVIEW'))throw Error()
  const [a,b,c,d]=trials[state.revision-1]
  const agreed=a===c&&b===d
  r.replaceChildren()
  const line=(tag,copy)=>{const el=document.createElement(tag);el.textContent=copy;r.append(el)}
  const ranges=qty=>{
    const groups=[]
    state.slots.forEach((claims,i)=>{
      if(claims.length!==qty)return
      const last=groups.at(-1)
      if(last&&last[1]===i)last[1]++
      else groups.push([i+1,i+1])
    })
    return groups.map(([a,b])=>a===b?a:a+'–'+b).join(', ')
  }
  line('h2',evidence.intent==='receipt'?evidence.receipt.status:evidence.intent==='overlap'?
   (duplicates?'Repeated serials · '+ranges(2):'No competing claims'):
   (missing?'Missing serials · '+ranges(0):'All 100 serials are covered'))
  line('p','Box '+serial+' · '+(owners.length?'Claimed by '+owners.join(' and '):'Missing from every sheet')+'. The auditor counted '+distinct+' distinct serials across three verified sheets.')
  line('p','Reviewer checked the receipt. '+evidence.receipt.status+' · No transfer initiated.')
  line('p',story[state.revision-1][1])
  line('h3','Recorded model test · '+(agreed?(a===distinct?'Matching counts':'Shared counting error'):'Different answers'))
  line('p','Inventory role: '+a+' / '+b+'　·　Challenge role: '+c+' / '+d)
  line('p','Saved answers from two prompts to the same Qwen3 4B model.')
  const steps={auditor:'Auditor',website_read_sources:'Read sheets',website_check_allocation:'Count serials',website_get_receipt:'Check status'}
  line('p','Live route · Reviewer → '+evidence.order.map(step=>steps[step]).join(' → '))
  const save=document.createElement('button')
  save.textContent='Save evidence (.json)'
  save.onclick=()=>{
   const link=document.createElement('a')
   const file=new Blob([JSON.stringify({synthetic:true,selected:serial,owners,summary:evidence.summary,receipt:evidence.receipt,toolOrder:evidence.order,keys:bundle.keys,reports:bundle.cases[state.revision-1]},null,2)],{type:'application/json'})
   link.href=URL.createObjectURL(file);link.download='sample-08-r'+state.revision+'.json';link.click()
   setTimeout(()=>URL.revokeObjectURL(link.href),5000)
  }
  r.append(save)
  const details=document.createElement('details')
  const summary=document.createElement('summary')
  summary.textContent='Optional · Check the receiving policy'
  const info=document.createElement('p')
  info.textContent='Load three public files from raw.githubusercontent.com for this check? GitHub receives a web request including your IP. The policy runs here on two counts. Your question, shipment and credentials stay in this browser.'
  const allow=document.createElement('button'),deny=document.createElement('button')
  allow.textContent='Allow once';deny.textContent='Keep local'
  const status=document.createElement('p');status.setAttribute('role','status')
  details.append(summary,info,allow,deny,status);r.append(details)
  const run=async ok=>{
   allow.disabled=deny.disabled=true
   status.textContent='Checking…'
   try{
    const answer=await secondReview(engine,evidence.summary,ok)
    status.textContent='Receiving policy · '+answer+' Local execution · No private context.'
   }catch(e){
    status.textContent=ok?'Policy unavailable. No external confirmation.':'Permission denied. No external request sent.'
    if(ok)console.warn('Policy check failed',e.message)
   }
  }
  allow.onclick=()=>run(true);deny.onclick=()=>run(false)
 }catch(e){if(e.message==='INVALID_BOX'){r.textContent='Choose one box from 1 to 100. For example, “Who claimed box 37?”';return}if(e.message!=='UNKNOWN_QUESTION')console.warn('Review failed',e.name,e.message.slice(0,120));r.textContent=e.message==='UNKNOWN_QUESTION'?'Try “Which boxes overlap?”, “What is missing?” or “Is the order on hold?”':'This run could not be verified. No decision was issued.'}
 finally{busy(false);r.focus({preventScroll:true});r.scrollIntoView({block:'nearest'})}
}
tabs.forEach((b,i)=>b.onclick=()=>show(i))
busy(true)
try{
 bundle=await (await fetch('./reports.json')).json()
  await engine.loadTop()
  if(engine.top.network.name!=='order_review'||engine.top.network.findFrontMan()!=='reviewer')throw Error('NETWORK_MISMATCH')
 await show(0)
}catch{$('evidenceNote').textContent='The agent network is unavailable. Refresh to retry.'}
