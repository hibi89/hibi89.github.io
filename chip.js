(() => {
const art=document.querySelector('.art')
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
 plates+='<g transform="translate(375,'+(190+j*57)+')"><path d="M-200 0V18Q-200 23 -190 28L-15 119Q0 127 15 119L190 28Q200 23 200 18V0Z" fill="'+(j===1?'url(#hi)':'url(#side)')+'" stroke="#bbf497" stroke-opacity=".5"/><path d="M-192 -7L-15 -99Q0 -107 15 -99L192 -7Q208 0 192 8L15 100Q0 108 -15 100L-192 8Q-208 0 -192 -7Z" fill="'+(j===1?'url(#hi)':'url(#chip-top)')+'" stroke="'+(j===0?'#cfefbe':'#85ac83')+'" stroke-width="1.3"/><g transform="scale(1 .52) rotate(45)"><rect x="-128" y="-128" width="256" height="256" rx="10" fill="url(#net)" stroke="#ddffaa" stroke-opacity=".39"/></g><g transform="translate(-181,15)">'+ticks+'</g><g fill="'+(j===1?'#284900':'#caff61')+'"><circle cx="137" cy="44" r="3"/><circle cx="149" cy="38" r="3"/><circle cx="161" cy="32" r="3"/></g></g>'
}
art.innerHTML='<svg viewBox="0 0 750 550" fill="none"><defs><linearGradient id="chip-top" x2=".85" y2="1"><stop stop-color="#779778"/><stop offset=".42" stop-color="#263f34"/><stop offset=".8" stop-color="#0c1515"/><stop offset="1" stop-color="#355139"/></linearGradient><linearGradient id="side"><stop stop-color="#395746"/><stop offset=".46" stop-color="#14201b"/><stop offset=".5" stop-color="#34493c"/><stop offset=".55" stop-color="#0a130e"/><stop offset="1" stop-color="#283b2a"/></linearGradient><linearGradient id="hi"><stop stop-color="#74b011"/><stop offset=".5" stop-color="#e2ff8a"/><stop offset="1" stop-color="#91ea1f"/></linearGradient><pattern id="net" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 16V0H16" stroke="#c7f4c4" opacity=".26"/></pattern><filter id="blur"><feGaussianBlur stdDeviation="23"/></filter></defs><g stroke="#91bb83" opacity=".35">'+wires+'</g><ellipse cx="375" cy="308" rx="210" ry="94" fill="#a2ff20" opacity=".28" filter="url(#blur)"/>'+plates+'<g transform="translate(375 190) scale(1 .52) rotate(-30)" stroke="#c4fe43" stroke-width="23"><path d="M0 -74V74M-74 0H74M-52 -52L52 52M-52 52L52 -52"/></g></svg>'

})()
