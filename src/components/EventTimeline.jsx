import c from '../weddingConfig'; import {motion} from 'framer-motion'; import {Reveal,Divider,Toran} from './Deco'; import {EventFx} from './Effects'
const bg=['#8a5a0a','#1f4536','#701c32','#1d2750'], accent=['✿ ❀ ✿','❧ ♪ ❧','❁ ✦ ❁','✧ ★ ✧']
// events that share a picture are shown together
const groups=Object.values(c.events.reduce((g,e)=>{(g[e.image||e.name]||=[]).push(e);return g},{}))
export default function EventTimeline(){return <section>{groups.map((g,i)=><div key={g[0].name} style={{background:`radial-gradient(circle at 50% 30%,${bg[i%4]},#2a0814 160%)`}} className="text-ivory text-center overflow-hidden relative"><EventFx type={i%4}/>
<Toran/><div className="relative z-10 px-5 pt-14 pb-10 max-w-3xl mx-auto">
{g[0].image&&<motion.div initial="hide" whileInView="show" viewport={{once:true}}><motion.div variants={{hide:{clipPath:'inset(0% 50% 0% 50%)'},show:{clipPath:'inset(0% 0% 0% 0%)'}}} transition={{duration:1.3}}><div className="overflow-hidden rounded-lg border-2 border-gold shadow-2xl group"><img src={g[0].image} alt={g.map(e=>e.name).join(' and ')+' illustration'} className="w-full h-auto transition duration-700 group-hover:scale-105"/></div></motion.div></motion.div>}
<p className="text-gold text-2xl mt-7" aria-hidden="true">{accent[i%4]}</p>
<div className="flex flex-col sm:flex-row justify-center gap-10 mt-3">{g.map((e,j)=><Reveal key={e.name} x={j%2?40:i%2?40:-40} className="flex-1"><h2 className="h">{e.name}</h2><Divider/><p className="font-display font-semibold text-2xl sm:text-3xl text-champagne tracking-wide">{e.date}, {e.time}</p><p className="mt-1 font-medium tracking-wide text-ivory/95">{e.venue}</p><p className="italic mt-3 text-base sm:text-lg leading-relaxed text-ivory/90">{e.text}</p></Reveal>)}</div>
{i<groups.length-1&&<motion.div initial={{scaleY:0}} whileInView={{scaleY:1}} viewport={{once:true}} transition={{duration:1}} className="origin-top w-px h-16 bg-gold mx-auto mt-10"/>}</div></div>)}</section>}
