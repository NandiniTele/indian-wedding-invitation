import {useEffect,useState} from 'react'; import {motion} from 'framer-motion'; import c from '../weddingConfig'
export default function Countdown(){const [now,set]=useState(Date.now())
useEffect(()=>{const i=setInterval(()=>set(Date.now()),1000);return()=>clearInterval(i)},[])
const s=Math.max(0,Math.floor((new Date(c.countdownTo||c.date)-now)/1000))
if(!s)return <p className="mt-6">The celebrations have begun.</p>
return <div className="flex justify-center gap-4 mt-10">{[['days',s/86400],['hours',s/3600%24],['minutes',s/60%60],['seconds',s%60]].map(([l,v])=>
<div key={l} className="frame rounded-t-full w-16 sm:w-24 pt-7 pb-3 bg-deep shadow-[0_0_28px_#c5a05a55]"><motion.b key={Math.floor(v)} initial={{y:-10,opacity:0}} animate={{y:0,opacity:1}} className="block font-display font-semibold text-3xl sm:text-5xl tabular-nums">{Math.floor(v)}</motion.b><span className="text-sm text-champagne">{l}</span></div>)}</div>}
