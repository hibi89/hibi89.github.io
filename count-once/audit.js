let saved
export function publish(state){saved=state}
export function query(name){
 if(!saved)throw Error('Evidence unavailable')
 if(name==='read_sources')return saved.claims
 if(name==='get_receipt')return {id:'sample-08',version:saved.revision,status:saved.duplicates||saved.missing?'HELD':'READY FOR HUMAN REVIEW',receipts:0,synthetic:true}
 return {distinct:saved.distinct,duplicates:saved.duplicates,missing:saved.missing,claimed:saved.total}
}
export async function examine(bundle,n){
 const set=bundle.cases[n]
 if(set.length!==3)throw Error('Missing issuer')
 const claims=[]
 for(const [i,doc] of set.entries()){
  const owner='ABC'[i]
  const pk=await crypto.subtle.importKey('jwk',bundle.keys[owner],'Ed25519',false,['verify'])
  const valid=await crypto.subtle.verify('Ed25519',pk,Uint8Array.from(atob(doc.signature),c=>c.charCodeAt(0)),new TextEncoder().encode(JSON.stringify(doc.body)))
  const {issuer,revision,range,lot}=doc.body
  if(!valid||issuer!==owner||revision!==n+1||lot!=='08'||range&&(!range.every(Number.isInteger)||range.length!==2||range[0]<1||range[1]>100||range[0]>range[1]))throw Error('Evidence mismatch')
  claims.push(doc.body)
 }
 const slots=Array.from({length:100},(_,j)=>claims.filter(c=>c.range&&j+1>=c.range[0]&&j+1<=c.range[1]).map(c=>c.issuer))
 const missing=slots.filter(s=>!s.length).length
 return {revision:n+1,claims,slots,missing,distinct:100-missing,duplicates:slots.filter(s=>s.length>1).length,total:slots.reduce((n,s)=>n+s.length,0)}
}
