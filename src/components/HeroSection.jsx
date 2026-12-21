import {motion,useScroll,useTransform,useReducedMotion} from 'framer-motion'; import c from '../weddingConfig'; import {Mandala,Divider} from './Deco'; import Countdown from './Countdown'; import {twoLines} from './InvitationOpening'
export default function HeroSection(){const {scrollY}=useScroll(),y=useTransform(scrollY,[0,800],[0,200]),still=useReducedMotion()
const In=({d,children,className})=><motion.div className={className} initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:d,duration:1.1}}>{children}</motion.div>
return <header className="paper relative min-h-screen flex flex-col items-center justify-center text-center px-6 py-20 overflow-hidden">
<motion.div style={{y:still?0:y}} className="absolute top-0 w-[640px] h-[640px] opacity-30"><Mandala className="spin w-full h-full"/></motion.div>
<div className="relative z-10"><In d={.6}><p className="font-display italic text-xl sm:text-2xl tracking-wide text-maroon/90">Together with their families</p></In>
<h2 className="bride-groom-names text-5xl sm:text-7xl md:text-8xl my-4 drop-shadow-[0_2px_20px_rgba(232,214,172,0.85)]"><In d={.9} className="shimmer">{twoLines(c.bride)}</In><In d={1.2} className="font-display italic font-medium text-2xl sm:text-3xl md:text-4xl text-gold my-2 tracking-[0.18em]">weds</In><In d={1.5} className="shimmer">{twoLines(c.groom)}</In></h2>
<Divider/><In d={1.8}><p className="max-w-md mx-auto leading-relaxed italic text-maroon/90">{c.invite}</p><p className="font-display font-semibold text-2xl sm:text-3xl mt-5 tracking-wider">{c.dateText}</p></In></div></header>}
export const CountdownBand=()=><section className="velvet text-center px-4 py-16"><h2 className="h">Counting the moments</h2><Countdown/></section>
