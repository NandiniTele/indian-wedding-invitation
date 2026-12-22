import {motion,useReducedMotion} from 'framer-motion'
import c from '../weddingConfig'
import {Divider,Mandala,Reveal} from './Deco'

export default function FamilySection(){
  const still=useReducedMotion()
  const portraits=[
    {src:c.bridePhoto,name:c.bride,role:c.brideLabel||'The Bride',line:c.brideLine,frame:c.brideFrame||{}},
    {src:c.groomPhoto,name:c.groom,role:c.groomLabel||'The Groom',line:c.groomLine,frame:c.groomFrame||{}},
  ]

  return <section className="paper px-5 sm:px-8 py-24 text-center relative overflow-hidden">
    <div className="max-w-4xl mx-auto">
      <Reveal>
        <p className="uppercase tracking-[0.28em] text-xs text-gold mb-2">Bride &amp; Groom</p>
        <h2 className="h !mb-2">The Celebrated Couple</h2>
        <Divider/>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-14 mt-12 mb-20">
        {portraits.map((p,idx)=>(
          <Reveal key={p.role} delay={idx*.18} className="flex flex-col items-center">
            <div className="relative w-full max-w-sm">
              <div className="absolute -inset-4 rounded-t-full border border-gold/30 pointer-events-none" aria-hidden="true"/>
              <Mandala className="w-14 h-14 mx-auto -mb-5 relative z-10 bg-ivory rounded-full p-1 border border-gold/60"/>
              <motion.div
                initial={still?{opacity:1}:{clipPath:'inset(10% 10% 10% 10%)',opacity:.4}}
                whileInView={{clipPath:'inset(0% 0% 0% 0%)',opacity:1}}
                viewport={{once:true,amount:.2}}
                transition={{duration:1.1,delay:idx*.15}}
                className="arch overflow-hidden bg-deep/5 group"
              >
                {/* zoom wrapper keeps per-photo framing separate from the hover zoom on the img */}
                <div style={{transform:`scale(${p.frame.zoom||1})`,transformOrigin:p.frame.origin||'50% 50%'}}>
                  <img
                    src={p.src}
                    alt={`${p.name} — ${p.role}`}
                    style={{objectPosition:p.frame.position||'50% 0%'}}
                    className="w-full aspect-[3/4] object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
              </motion.div>
            </div>
            <div className="mt-7">
              <span className="inline-block uppercase tracking-[0.24em] text-xs text-gold border-b border-gold/50 pb-1">{p.role}</span>
              <h3 className="bride-groom-names text-3xl sm:text-4xl mt-3 leading-tight text-maroon">{p.name}</h3>
              {p.line&&<p className="italic text-maroon/80 mt-2 max-w-xs mx-auto">{p.line}</p>}
            </div>
          </Reveal>
        ))}
      </div>

      <div className="frame max-w-xl mx-auto px-6 py-14 bg-ivory/75">
        <Reveal>
          <h2 className="h">With the blessings of</h2>
        </Reveal>
        {c.families.map((f,i)=>(
          <Reveal key={f.side} delay={.2*(i+1)}>
            {/* between the two families, the same "&" as between the names in the first section replaces the mandala */}
            {i>0?<Divider center={<span className="font-display italic font-medium text-3xl sm:text-4xl md:text-5xl leading-none text-gold">&amp;</span>}/>:<div className="h-4"/>}
            {/* one label per side, then grandparents' names, then parents' names */}
            <h3 className="italic text-maroon/85">{f.grandparents?'Grandparents and Parents':'Parents'} of the {f.side}</h3>
            {f.grandparents&&<p className="text-[18px] mt-2">{f.grandparents}</p>}
            <p className="font-display text-3xl mt-2">{f.parents}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
}
