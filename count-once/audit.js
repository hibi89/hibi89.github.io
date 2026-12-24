// Trust the demo issuers shipped in the application, not keys supplied by a report.
const issuers={"A":{"kty":"OKP","crv":"Ed25519","x":"M5rS79hE5XLouHqjpNhdt9qMWmu_2QBfa1QK25dK2hI"},"B":{"kty":"OKP","crv":"Ed25519","x":"zMBr9JY8_2zQBvlMhFvniB2a8rLafzVzSBM9jYK85BM"},"C":{"kty":"OKP","crv":"Ed25519","x":"eiSb3GZHG3Iek-W1PKGpQW8x9ag2I6IpiGZMyWsuVcA"}}
let saved
export function publish(state){saved=state}
export function query(name){
 if(!saved)throw Error('Evidence unavailable')
 if(name==='read_sources')return saved.claims
 if(name==='get_receipt')return {id:'sample-08',version:saved.revision,status:saved.duplicates||saved.missing?'HELD':'READY FOR HUMAN REVIEW',receipts:0,synthetic:true}
 return {distinct:saved.distinct,duplicates:saved.duplicates,missing:saved.missing,claimed:saved.total}
}
// Profiles are set by the host. Never use issuer keys from a submitted report as a trust source.
export const examine=(bundle,n)=>verifySeries(bundle,n,{issuers,lot:'08',first:1,size:100,revisions:4})
export async function verifySeries(bundle,n,profile){
 const {issuers,lot:expected,first,size,revisions}=structuredClone(profile)
 if(![first,size,revisions].every(x=>Number.isSafeInteger(x)&&x>0)||!Number.isSafeInteger(first+size)||size>10000||typeof expected!=='string'||!expected)throw Error('Invalid scope')
 bundle=structuredClone(bundle)

 if(!Number.isInteger(n)||n<0||n>=revisions||Object.keys(bundle.keys).length!==3)throw Error('Invalid revision or issuers')
 const set=bundle.cases[n]
 if(set.length!==3)throw Error('Missing issuer')
 const claims=[]
 for(const [i,doc] of set.entries()){
  const owner='ABC'[i]
  const key=bundle.keys[owner],trusted=issuers[owner]
  if(Object.keys(key).length!==3||Object.keys(trusted).some(k=>key[k]!==trusted[k]))throw Error('Issuer mismatch')
  const pk=await crypto.subtle.importKey('jwk',trusted,'Ed25519',false,['verify'])
  const valid=await crypto.subtle.verify('Ed25519',pk,Uint8Array.from(atob(doc.signature),c=>c.charCodeAt(0)),new TextEncoder().encode(JSON.stringify(doc.body)))
  const {issuer,revision,range,lot}=doc.body
  if(!valid||issuer!==owner||revision!==n+1||lot!==expected||range!==null&&(!Array.isArray(range)||!range.every(Number.isInteger)||range.length!==2||range[0]<first||range[1]>=first+size||range[0]>range[1]))throw Error('Evidence mismatch')
  claims.push(doc.body)
 }
 const slots=Array.from({length:size},(_,j)=>claims.filter(c=>c.range&&j+first>=c.range[0]&&j+first<=c.range[1]).map(c=>c.issuer))
 const missing=slots.filter(s=>!s.length).length
 return {revision:n+1,claims,slots,missing,distinct:size-missing,duplicates:slots.filter(s=>s.length>1).length,total:slots.reduce((n,s)=>n+s.length,0)}
}
