import { chromium } from 'playwright'
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs'
import {strict as assert} from 'node:assert'
const base=process.env.LIVE==='true'?'https://hibi89.github.io/count-once/':'http://127.0.0.1:41573/'
const root='review-output/'
mkdirSync(root,{recursive:true})
const browser=await chromium.launch()
const notes=[],outside=[],errors=[]
const note=msg=>{notes.push(msg);console.log(msg)}
const pageFor=async(width=1440,height=1060,record=false)=>{
 const viewport={width,height}
 const ctx=await browser.newContext({viewport,locale:'en-US',reducedMotion:'reduce',...(record?{recordVideo:{dir:root+'raw',size:viewport}}:{})})
 const page=await ctx.newPage()
 page.setDefaultTimeout(7000)
 page.on('pageerror',err=>errors.push(err.message))
 page.on('console',m=>{if(['warning','error'].includes(m.type()))console.log(m.text().slice(0,170))})
 page.on('request',req=>{
  const url=new URL(req.url())
  if(url.protocol==='https:'&&url.origin!==new URL(base).origin)outside.push([url.hostname,url.pathname.split('/').pop(),req.method(),!!req.headers().authorization,!!req.headers().cookie,!!req.headers().referer])
 })
 await page.goto(base)
 await page.getByText(/signatures verified/).waitFor()
 await page.evaluate(()=>document.fonts.ready)
 return page
}
const btn=(p,name)=>p.getByRole('button',{name})
const go=async(p,n)=>{
 await p.locator('[data-n="'+n+'"]').click()
 await p.getByText('revision '+(n+1),{exact:false}).waitFor()
}
const run=async(p,q='')=>{
 await p.locator('#question').fill(q)
 await p.locator('#run').click()
 await p.locator('#run:enabled').waitFor()
 const txt=await p.locator('#report').innerText()
 note(txt.replaceAll('\n',' ').slice(0,215))
 assert.ok(txt.includes('Reviewer checked'),txt)
 return txt
}
const shoot=(p,name)=>p.screenshot({path:root+name+'.png',fullPage:true,animations:'disabled'})
let page
try{
 page=await pageFor()
 const p=page
 await shoot(p,'01-original')
 for(const [i,n,q,step] of [[0,76,'How many are missing?','Count serials'],[1,96,'Which boxes overlap?','Read sheets'],[2,100,'Is the order on hold?','Check status'],[3,100,'','Count serials']]){
  await go(p,i)
  const result=await run(p,q)
  assert.ok(result.includes(n+' distinct')&&result.includes(i===3?'READY FOR HUMAN REVIEW':'HELD'))
  assert.ok(result.includes(i===2?'Reviewer → '+step:'Auditor → '+step))
  const dl=p.waitForEvent('download')
  await btn(p,/Save evidence/).click()
  const file=root+'revision-'+(i+1)+'.json'
  await (await dl).saveAs(file)
  assert.equal(JSON.parse(readFileSync(file)).receipt.version,i+1)
  if(i===2)await shoot(p,'02-disputed')
 }
 await p.getByText(/Optional · Check/).click()
 await btn(p,/Keep local/).click()
 await p.getByText(/Permission denied/).waitFor()
 assert.equal(outside.length,0)
 await p.getByText(/Technical notes/).click()
 await p.locator('#checks').click()
 const check=await p.locator('#checkResult').innerText()
 note(check)
 assert.match(check,/Blocked as expected.*Missing agent/)
 assert.equal(outside.length,0)
 await p.getByText(/Technical notes/).click()
 await run(p,'Is the order on hold?')
 await p.getByText(/Optional · Check/).click()
 await btn(p,/Allow once/).click()
 await p.locator('#report [role=status]').filter({hasText:/No private|unavailable/}).waitFor()
 note(await p.locator('#report [role=status]').innerText())
 assert.match(await p.locator('#report [role=status]').innerText(),/Inspect the actual shipment/)
 assert.deepEqual(outside.map(a=>a[1]).sort(),['agent-manifest.json','links.json','receiving.network.json'])
 for(const [host,file,method,auth,cookie,referrer] of outside){
  assert.equal(host,'raw.githubusercontent.com');assert.equal(method,'GET');assert.ok(!auth&&!cookie&&!referrer)
 }
 await shoot(p,'03-ready')
 assert.match(await run(p,'Who claimed box 37?'),/Box 37 · Claimed by A\./)
 await p.locator('#question').fill('Who claimed box 101?')
 await p.locator('#run').click()
 await p.getByText(/Choose one box/).waitFor()
 await p.locator('#question').fill('can i buy stocks')
 await p.locator('#run').click()
 await p.getByText(/Try “Which/).waitFor()
 await p.context().close()
 for(const width of [360,390,768,1280]){
  page=await pageFor(width,850)
  await go(page,2)
  await run(page,'Which boxes overlap?')
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  if(width===390)await shoot(page,'04-mobile')
  await page.context().close()
 }
 page=await pageFor()
 await page.route('**/reports.json',async route=>{
  const r=await route.fetch()
  const json=await r.json()
  json.cases[0][0].body.range[1]=59
  await route.fulfill({json})
 })
 await page.reload()
 await page.getByText('UNVERIFIED').waitFor()
 assert.ok(await page.locator('#run').isDisabled())
 await page.context().close()
 page=await pageFor()
 await page.route('https://raw.githubusercontent.com/**/agent-manifest.json',route=>route.fulfill({json:{networks:[{name:'not_the_requested_network',hocon:'./wrong.json'}]}}))
 await run(page,'Which boxes overlap?')
 await page.getByText(/Optional · Check/).click()
 await btn(page,/Allow once/).click()
 await page.getByText(/Policy unavailable/).waitFor()
 assert.ok(!outside.some(request=>request[1]==='wrong.json'))
 await page.context().close()
 assert.deepEqual(errors,[])
 note('All browser checks passed.')
 if(process.env.RECORD==='true'){
  const {record}=await import('./film.mjs')
  await record({pageFor,go,run,root})
 }
}finally{
 if(page&&!page.isClosed())await shoot(page,'last-screen').catch(()=>{})
 writeFileSync(root+'checks.json',JSON.stringify({base,notes,outside,errors},null,2))
 await browser.close()
}
