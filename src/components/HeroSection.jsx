import {motion,useScroll,useTransform,useReducedMotion} from 'framer-motion'; import c from '../weddingConfig'; import {Mandala,Divider} from './Deco'; import Countdown from './Countdown'
export default function HeroSection(){const {scrollY}=useScroll(),y=useTransform(scrollY,[0,800],[0,200]),still=useReducedMotion()
const In=({d,children,className})=><motion.div className={className} initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:d,duration:1.1}}>{children}</motion.div>
return <header className="paper relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden">
<motion.div style={{y:still?0:y}} className="absolute top-0 w-[640px] h-[640px] opacity-30"><Mandala className="spin w-full h-full"/></motion.div>
<div className="relative"><In d={.6}><p className="italic">Together with their families</p></In>
<h2 className="font-script text-7xl md:text-9xl my-4 leading-none drop-shadow-[0_0_18px_#e8d6ac]"><In d={.9} className="shimmer">{c.bride}</In><In d={1.2} className="text-4xl text-gold my-2">weds</In><In d={1.5} className="shimmer">{c.groom}</In></h2>
<Divider/><In d={1.8}><p className="max-w-md mx-auto">{c.invite}</p><p className="font-display text-3xl mt-4">{c.dateText}</p></In></div></header>}
export const CountdownBand=()=><section className="velvet text-center px-4 py-16"><h2 className="h">Counting the moments</h2><Countdown/></section>
