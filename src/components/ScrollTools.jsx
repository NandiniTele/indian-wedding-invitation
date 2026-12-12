import {motion,useScroll,useMotionValueEvent} from 'framer-motion'; import {useState} from 'react'; import {ArrowUp} from 'lucide-react'
export default function ScrollTools(){const {scrollY,scrollYProgress}=useScroll(),[up,set]=useState(false)
useMotionValueEvent(scrollY,'change',v=>set(v>700))
return <><motion.div style={{scaleX:scrollYProgress}} className="fixed top-0 inset-x-0 h-1 bg-gold origin-left z-40"/>
{up&&<button aria-label="Back to top" onClick={()=>scrollTo({top:0})} className="btn fixed left-3 bottom-3 z-40 !p-3"><ArrowUp size={20}/></button>}</>}
