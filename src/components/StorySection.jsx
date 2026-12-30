import {motion,useReducedMotion} from 'framer-motion'
import c from '../weddingConfig'
import {Divider,Reveal,Tilt3D,Toran} from './Deco'

export default function StorySection(){
  const still=useReducedMotion()
  const items=c.story||[]
  if(!items.length)return null

  return <section className="velvet relative overflow-hidden">
    <Toran/>
    <div className="px-5 sm:px-8 py-24 max-w-4xl mx-auto text-center">
      <Reveal>
        <p className="uppercase tracking-[0.28em] text-xs text-champagne/80 mb-2">Our Journey</p>
        <h2 className="h !mb-2 shimmer-gold">Our Story</h2>
        <Divider dark/>
        <p className="italic text-champagne/90 max-w-lg mx-auto mb-14">Every chapter led us closer to this sacred celebration.</p>
      </Reveal>

      <div className="relative">
        <motion.div
          initial={still?{scaleY:1}:{scaleY:0}}
          whileInView={{scaleY:1}}
          viewport={{once:true,amount:.1}}
          transition={{duration:1.3}}
          aria-hidden="true"
          className="origin-top absolute left-5 md:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-gold to-transparent -translate-x-1/2"
        />

        <div className="space-y-12">
          {items.map((item,i)=>{
            const right=i%2===1
            return <div key={item.title} className="relative pl-14 md:pl-0 md:grid md:grid-cols-2 md:gap-12 items-center">
              <div aria-hidden="true" className="absolute left-5 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-8 h-8 rounded-full bg-deep border-2 border-gold flex items-center justify-center text-champagne text-xs shadow-[0_0_16px_#c5a05a88] z-10">
                ✦
              </div>

              <Reveal
                x={still?0:(right?36:-36)}
                delay={.1}
                className={`text-left ${right?'md:col-start-2':'md:col-start-1 md:text-right'}`}
              >
                <Tilt3D max={6}>
                  <div className="frame bg-deep/65 backdrop-blur-sm p-6 sm:p-8 rounded-lg">
                    <div className={`flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold ${right?'':'md:justify-end'}`}>
                      {item.stage&&<span>{item.stage}</span>}
                      {item.stage&&item.date&&<span aria-hidden="true">•</span>}
                      {item.date&&<span className="text-champagne/90">{item.date}</span>}
                    </div>
                    <h3 className="font-display text-3xl text-ivory mt-2">{item.title}</h3>
                    <p className="text-champagne/90 mt-3 leading-relaxed">{item.text}</p>
                  </div>
                </Tilt3D>
              </Reveal>
            </div>
          })}
        </div>
      </div>
    </div>
  </section>
}
