import {useState} from 'react'; import c from '../weddingConfig'
const box='transition focus:shadow-[0_0_18px_#c5a05a88] w-full mt-1 rounded-md border border-gold bg-white p-3'
export default function RSVPSection(){const [msg,set]=useState(''),[busy,setBusy]=useState(false),[guests,setG]=useState(1),[done,setDone]=useState(false)
async function send(e){e.preventDefault();const form=e.target,d=Object.fromEntries(new FormData(form));const {endpoint,whatsapp}=c.rsvp
 const name=String(d.name||'').trim(), phone=String(d.phone||'').trim(), digits=phone.replace(/\D/g,'')
 if(!name)return set('Please enter your name.')
 if(!/^\+?[\d\s-]{10,18}$/.test(phone)||digits.length<10||digits.length>15)return set('Enter a phone number with at least 10 digits.')
 if(endpoint){setBusy(true);set('');try{const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...d,name,phone})});const res=await r.json().catch(()=>({}));if(!r.ok)throw new Error(res.error||'Request failed');setDone(true)}catch(err){set(err.message&&err.message!=='Request failed'?err.message:'Your RSVP was not sent. Please try again.')}setBusy(false)}
 else if(whatsapp){window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(Object.entries({...d,name,phone}).map(([k,v])=>k+': '+v).join('\n'))}`,'_blank');set('Press send in WhatsApp to complete your RSVP.')}
 else set('RSVP is not set up yet, so nothing was sent. Please contact the family directly.')}
return <section className="sec !max-w-md"><h2 className="h">Will you join us?</h2>{done?<p role="status" className="frame p-8 sm:p-10 font-display font-semibold text-2xl sm:text-3xl">✦ Thank you. Your RSVP has been received. ✦</p>:<form onSubmit={send} noValidate className="space-y-4 text-left">
<label className="block">Your name<input name="name" autoComplete="name" className={box}/></label>
<label className="block">Phone number<input name="phone" type="tel" autoComplete="tel" className={box}/></label>
<div>Number attending<div className="flex items-center gap-4 mt-1">{[-1,1].map(k=><button type="button" key={k} style={{order:k+1}} aria-label={k<0?'Fewer guests':'More guests'} onClick={()=>setG(g=>Math.min(20,Math.max(0,g+k)))} className="btn !px-5 !py-2">{k<0?'−':'+'}</button>)}<output style={{order:1}} className="font-display font-semibold text-2xl sm:text-3xl w-10 text-center">{guests}</output><input type="hidden" name="guests" value={guests}/></div></div>
<fieldset><legend>Attendance</legend><div className="grid grid-cols-2 gap-3 mt-1">{['Joyfully attending','Unable to attend'].map((v,i)=><label key={v} className="cursor-pointer"><input type="radio" name="attending" value={v} defaultChecked={!i} className="peer sr-only"/><span className="block h-full text-center rounded-full border border-gold p-3 transition peer-checked:bg-maroon peer-checked:text-ivory peer-focus-visible:ring-4 ring-gold">{v}</span></label>)}</div></fieldset>
<label className="block">Message (optional)<textarea name="message" rows="3" className={box}/></label>
<button disabled={busy} className="btn w-full justify-center">{busy?'Sending…':'Send RSVP'}</button><p role="status" className="text-center">{msg}</p></form>}</section>}
