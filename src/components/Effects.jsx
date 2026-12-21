import {useEffect,useState} from 'react'; import {useReducedMotion,motion} from 'framer-motion'
const many=(n,f)=>[...Array(n)].map((_,i)=>f(i))
export const Diyas=()=><div className="flex justify-center gap-6 mt-10 text-3xl" aria-hidden="true">{many(5,i=><span key={i} className="flame" style={{animationDelay:-i*.3+'s'}}>🪔</span>)}</div>
// a little shower of petals wherever the guest taps
export function TapBurst(){const [b,set]=useState([]),still=useReducedMotion()
useEffect(()=>{if(still)return;const f=e=>{if(!e.clientX)return;const id=e.timeStamp;set(a=>[...a.slice(-3),{id,x:e.clientX,y:e.clientY}]);setTimeout(()=>set(a=>a.filter(p=>p.id!==id)),1100)}
 addEventListener('click',f);return()=>removeEventListener('click',f)},[still])
return b.map(p=>many(10,i=><motion.i key={p.id+'-'+i} aria-hidden="true" className="fixed z-40 w-2 h-3 pointer-events-none" style={{left:p.x,top:p.y,borderRadius:'80% 0',background:['#d9a5a5','#e39a2d','#c5a05a'][i%3]}} animate={{x:Math.cos(i*.63)*60,y:Math.sin(i*.63)*60+40,rotate:240,opacity:0}} transition={{duration:1}}/>))}
