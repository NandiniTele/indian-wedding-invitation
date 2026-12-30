import {motion} from 'framer-motion'
import c from '../weddingConfig'
import {Mandala,Divider,Reveal,Toran} from './Deco'
import {Diyas} from './Effects'

export default function FooterSection(){
  return <footer className="velvet text-center overflow-hidden">
    <Toran/>
    <div className="px-6 py-28">
      <motion.div initial={{rotate:-90,rotateX:25,scale:.4,opacity:0,transformPerspective:1000}} whileInView={{rotate:0,rotateX:0,scale:1,opacity:1}} viewport={{once:true}} transition={{duration:2.2,ease:[.22,1,.36,1]}} className="w-56 mx-auto">
        <Mandala/>
      </motion.div>
      <Reveal delay={.4}>
        <p className="font-display italic text-xl sm:text-2xl my-6 max-w-md mx-auto leading-relaxed text-ivory/95">Thank you for being part of our story. We can't wait to celebrate with you.</p>
        <h2 className="bride-groom-names text-4xl sm:text-6xl text-champagne drop-shadow-[0_2px_16px_rgba(232,214,172,0.4)] py-2">{c.bride} <span className="font-display italic font-medium text-2xl sm:text-3xl text-gold mx-1">&amp;</span> {c.groom}</h2>
        <Divider dark/>
        <p className="font-display font-semibold text-2xl sm:text-3xl tracking-wider text-champagne mt-2">{c.dateText}</p>
        <p className="text-gold text-3xl mt-4" aria-hidden="true">❀ ❦ ❀</p>
        <Diyas/>
        {c.conceptNote&&<p className="mt-10 text-xs tracking-wide text-champagne/70 italic max-w-md mx-auto">{c.conceptNote}</p>}
      </Reveal>
    </div>
  </footer>
}
