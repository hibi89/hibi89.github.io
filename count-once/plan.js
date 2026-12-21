// Offline function-call fixture. The official runner still dispatches both agents
// and their tools. No model credentials or remote inference are used.
export async function checkNetwork(engine){
  const seen=new Map(),order=[]
  let failure
  const originals=[]
  for(const entry of engine.actions.entries.values()){
    const fn=entry.execute
    originals.push(()=>{entry.execute=fn})
    entry.execute=async(...args)=>{
      try{
        const data=await fn(...args)
        seen.set(entry.name,data)
        return data
      }catch(e){failure=e;throw e}
    }
  }
  const llm=engine.top.llm
  engine.top.llm={mock:true,baseUrl:'browser://mock',
    async chat({tools,messages}){
      const names=tools.map(t=>t.function.name)
      const reviewer=names.includes('auditor')
      const todo=reviewer?['auditor','website_get_receipt']:['website_read_sources','website_check_allocation']
      const completed=new Set(messages.flatMap(m=>m.tool_calls||[]).map(t=>t.function.name))
      const next=todo.find(n=>!completed.has(n))
      if(!next)return {toolCalls:[],content:JSON.stringify({synthetic:true,summary:seen.get('check_allocation'),receipt:seen.get('get_receipt')})}
      if(!names.includes(next))throw Error('MISSING_TOOL '+next)
      order.push(next)
      const args=next==='auditor'?{request:'Check signed allocation reports.'}:{}
      return {content:'',toolCalls:[{id:'step'+order.length,type:'function',function:{name:next,arguments:JSON.stringify(args)}}]}
    }}
  try{
    await engine.run('Compare the three signed sources and check the order receipt.')
    if(failure)throw failure
    if(seen.size!==3||!order.includes('auditor'))throw Error('NETWORK_STEP '+order.join(' / '))
    return {summary:seen.get('check_allocation'),reports:seen.get('read_sources'),receipt:seen.get('get_receipt'),order}
  }finally{
    engine.top.llm=llm
    originals.forEach(restore=>restore())
  }
}
