import {motion,useReducedMotion} from 'framer-motion'

export function Mandala({className=''}){
  return <svg viewBox="-50 -50 100 100" className={className} fill="none" stroke="#c5a05a" strokeWidth=".5" aria-hidden="true">
    {[...Array(24)].map((_,i)=><g key={i} transform={`rotate(${i*15})`}><path d="M0-14C9-25 7-37 0-47C-7-37-9-25 0-14M0-20C4-27 3-32 0-37C-3-32-4-27 0-20"/><circle cy="-43" cx="6" r="1.3"/></g>)}
    <circle r="14"/><circle r="9"/><circle r="48"/><circle r="49.5" strokeDasharray="1 2"/>
  </svg>
}

// center: optional replacement for the middle mandala (e.g. an "&")
export const Divider=({dark=false,center})=><motion.div initial={{scaleX:0,opacity:0}} whileInView={{scaleX:1,opacity:1}} viewport={{once:true}} transition={{duration:1}} className="flex items-center justify-center gap-3 my-6" aria-hidden="true">
  <i className={`h-px w-20 sm:w-28 bg-gradient-to-r from-transparent ${dark?'to-champagne/80':'to-gold'}`}/>
  <span className="text-gold text-xs">✦</span>
  {center||<Mandala className="w-9"/>}
  <span className="text-gold text-xs">✦</span>
  <i className={`h-px w-20 sm:w-28 bg-gradient-to-l from-transparent ${dark?'to-champagne/80':'to-gold'}`}/>
</motion.div>

export const Reveal=({children,delay=0,x=0,...p})=>{
  const still=useReducedMotion()
  return <motion.div initial={still?{opacity:1}:{opacity:0,y:x?0:28,x}} whileInView={{opacity:1,x:0,y:0}} viewport={{once:true,amount:.15}} transition={{duration:.85,delay}} {...p}>{children}</motion.div>
}

export const Ambient=()=><div aria-hidden="true">
  {[...Array(9)].map((_,i)=><i key={i} className="petal" style={{left:i*11+4+'%',animationDelay:-i*1.9+'s',animationDuration:11+i%4*2+'s'}}/>)}
  {[...Array(14)].map((_,i)=><i key={'d'+i} className="dust z-30" style={{left:i*37%97+'%',top:i*53%91+'%',animationDelay:-i*.8+'s'}}/>)}
</div>

// marigold garland used between sections
export const Toran=()=><svg viewBox="0 0 360 34" preserveAspectRatio="xMidYMin slice" className="w-full h-9 -mb-9 relative z-10 pointer-events-none" aria-hidden="true">
  {[...Array(61)].map((_,i)=><circle key={i} cx={i*6} cy={5+Math.abs(Math.sin(i*Math.PI/10))*22} r="4" fill={i%3?'#e39a2d':'#f4c542'}/>)}
</svg>
