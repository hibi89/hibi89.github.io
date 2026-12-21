import {writeFileSync} from 'node:fs'
import {setTimeout as dwell} from 'node:timers/promises'
import {strict as assert} from 'node:assert'
export async function record({pageFor,go,run,root}){
 const before=Date.now()
 const page=await pageFor(1728,1080,true)
 const video=page.video()
 const t=()=>Date.now()-before
 const cues=[]
 const shot=async(text,ms)=>{
  const start=t()
  await dwell(ms)
  cues.push({start,end:t(),text})
 }
 const focus=async selector=>{
  await page.locator(selector).evaluate(e=>e.scrollIntoView({block:'center',behavior:'smooth'}))
  await dwell(800)
 }
 const top=async()=>{
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'smooth'}))
  await dwell(850)
 }
 const type=async q=>{
  const el=page.locator('#question')
  await el.fill('')
  await el.pressSequentially(q,{delay:49})
  await dwell(650)
 }
 const clickRun=async()=>{
  await page.locator('#run').click()
  await page.getByText(/Reviewer checked/).waitFor()
  await focus('#report')
 }
 await shot('Two suppliers promise 100 boxes. How many are actually on their lists?',4600)
 await focus('#evidence')
 await page.getByRole('button',{name:'Box 37 A and B',exact:true}).click()
 await shot('Both suppliers claim box 37. The orange area covers 24 repeated numbers.',5000)
 await shot('The empty cells show a second problem. No one has claimed boxes 77 through 100.',5300)
 await top()
 await type('Who claimed this box?')
 await clickRun()
 await shot('The reviewer calls the auditor to check the supplier sheets and count each serial once.',5500)
 await shot('Two model roles previously reported 100. The tool check finds only 76.',4900)
 await go(page,1)
 await focus('#evidence')
 await shot('Supplier C offers 24 more. Four overlap again, leaving us four short.',5600)
 await go(page,2)
 await focus('#evidence')
 await shot('Now every box is covered. But the suppliers still claim 124 units.',5300)
 await top()
 await type('Is the order on hold?')
 await clickRun()
 await shot('A question about status checks the receipt first. The order stays on hold.',4800)
 await shot('Both model roles counted 100. Only one recommended a hold.',4200)
 await go(page,3)
 await focus('#evidence')
 await shot('B corrects its claim. Now every box appears exactly once.',5000)
 await top()
 await type('How many boxes are missing?')
 await clickRun()
 await shot('A clean count makes the paperwork ready for human review.',4100)
 await page.getByText(/Optional · Check/).click()
 await focus('#report details')
 await shot('An optional second site publishes a receiving policy. Loading it requires permission.',5300)
 await page.getByRole('button',{name:/Allow once/}).click()
 await page.getByText(/Inspect the actual shipment/).waitFor()
 await focus('#report details')
 await shot('The policy runs here. Only the two counts are used. A person still needs to inspect the boxes.',5900)
 const dl=page.waitForEvent('download')
 await page.getByRole('button',{name:/Save evidence/}).click()
 assert.equal((await dl).suggestedFilename(),'sample-08-r4.json')
 await shot('Save the signed reports and the audit result together. No money moves.',4900)
 await top()
 await dwell(2200)
 assert.ok(t()<115000)
 await page.context().close()
 await video.saveAs(root+'Count-Once.webm')
 await video.delete()
 const stamp=ms=>new Date(ms).toISOString().slice(11,23)
 const srt=cues.map(({start,end,text},i)=>(i+1)+'\n'+stamp(start).replace('.',',')+' --> '+stamp(end).replace('.',',')+'\n'+text+'\n').join('\n')
 writeFileSync(root+'Count-Once.srt',srt)
 writeFileSync(root+'cues.json',JSON.stringify(cues,null,2))
}
