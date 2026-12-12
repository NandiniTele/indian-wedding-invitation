import {useEffect,useState} from 'react'; import {useReducedMotion,motion} from 'framer-motion'
const at=(i,n)=>(i+.5)*100/n+'%'
const many=(n,f)=>[...Array(n)].map((_,i)=>f(i))
// one decoration per ceremony, in the same order as the event sections
export function EventFx({type}){return <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
{type===0&&many(16,i=><i key={i} className="drop" style={{left:at(i,16),animationDelay:-i*.7+'s',background:i%2?'#ffb627':'#ffd966'}}/>)}
{type===1&&<>{many(14,i=><i key={i} className="bulb" style={{left:at(i,14),top:38+(i%2)*10,animationDelay:i%5*.3+'s'}}/>)}{[6,88].map(l=><span key={l} className="swing text-5xl" style={{left:l+'%'}}>🏮</span>)}</>}
{type===2&&[5,18,74,87].map((l,i)=><span key={l} className="swing text-4xl" style={{left:l+'%',animationDelay:-i*.6+'s'}}>🔔</span>)}
{type===3&&[[12,8],[82,14],[25,62],[75,70]].map(([l,t],i)=><span key={i} className="boom" style={{left:l+'%',top:t+'%',animationDelay:i*.7+'s'}}>{many(12,k=><i key={k} style={{transform:`rotate(${k*30}deg) translateY(-34px)`}}/>)}</span>)}
</div>}
export const Diyas=()=><div className="flex justify-center gap-6 mt-10 text-3xl" aria-hidden="true">{many(5,i=><span key={i} className="flame" style={{animationDelay:-i*.3+'s'}}>🪔</span>)}</div>
// a little shower of petals wherever the guest taps
export function TapBurst(){const [b,set]=useState([]),still=useReducedMotion()
useEffect(()=>{if(still)return;const f=e=>{if(!e.clientX)return;const id=e.timeStamp;set(a=>[...a.slice(-3),{id,x:e.clientX,y:e.clientY}]);setTimeout(()=>set(a=>a.filter(p=>p.id!==id)),1100)}
 addEventListener('click',f);return()=>removeEventListener('click',f)},[still])
return b.map(p=>many(10,i=><motion.i key={p.id+'-'+i} aria-hidden="true" className="fixed z-40 w-2 h-3 pointer-events-none" style={{left:p.x,top:p.y,borderRadius:'80% 0',background:['#d9a5a5','#e39a2d','#c5a05a'][i%3]}} animate={{x:Math.cos(i*.63)*60,y:Math.sin(i*.63)*60+40,rotate:240,opacity:0}} transition={{duration:1}}/>))}
