import {motion,useReducedMotion} from 'framer-motion'
import c from '../weddingConfig'
import {Reveal,Divider,Tilt3D,Toran} from './Deco'
import {EventFx} from './Effects'

const bg=['#8a5a0a','#1f4536','#4b1942','#701c32','#1d2750']
const accent=['✿ ❀ ✿','❧ ❁ ❧','♪ ✦ ♪','❁ ❦ ❁','✧ ★ ✧']
const fxMap=[0,1,1,2,3]

// events that share a picture are shown together
const groups=Object.values(c.events.reduce((g,e)=>{(g[e.image||e.name]||=[]).push(e);return g},{}))

export default function EventTimeline(){
  const still=useReducedMotion()
  return <section>
    {groups.map((g,i)=>(
      <div
        key={g[0].name}
        style={{background:`radial-gradient(circle at 50% 30%,${bg[i%bg.length]},#2a0814 160%)`}}
        className="text-ivory text-center overflow-hidden relative"
      >
        <EventFx type={fxMap[i%fxMap.length]}/>
        <Toran/>
        <div className="px-5 pt-16 pb-12 max-w-3xl mx-auto relative z-10">
          {g[0].image&&(
            <motion.div initial={still?'show':'hide'} whileInView="show" viewport={{once:true}}>
              <motion.div variants={{hide:{clipPath:'inset(0% 50% 0% 50%)'},show:{clipPath:'inset(0% 0% 0% 0%)'}}} transition={{duration:1.3}}>
                <div className="overflow-hidden rounded-lg border-2 border-gold shadow-2xl group">
                  <img src={g[0].image} alt={g.map(e=>e.name).join(' and ')+' illustration'} className="w-full h-auto transition duration-700 group-hover:scale-105"/>
                </div>
              </motion.div>
            </motion.div>
          )}

          {g.filter(e=>e.photo).map(e=>(
            <Reveal key={e.photo} className="max-w-lg mx-auto mt-6">
              <Tilt3D max={6} className="frame p-2 bg-black/20 rounded-lg lux-card">
                <div className="overflow-hidden rounded">
                  <img
                    src={e.photo}
                    alt={e.name+' ceremony'}
                    loading="lazy"
                    className="w-full h-auto max-h-[520px] object-cover object-top transition duration-700 hover:scale-105"
                  />
                </div>
              </Tilt3D>
            </Reveal>
          ))}

          <p className="text-gold text-2xl mt-8" aria-hidden="true">{accent[i%accent.length]}</p>

          <div className="flex flex-col sm:flex-row justify-center gap-10 mt-3">
            {g.map((e,j)=>(
              <Reveal key={e.name} x={still?0:(j%2?36:i%2?36:-36)} className="flex-1">
                <h2 className="h !mb-2">{e.name}</h2>
                <Divider dark/>
                <p className="font-display text-2xl text-champagne">{e.date} &bull; {e.time}</p>
                <p className="mt-1 text-ivory/90">{e.venue}</p>
                {e.attire&&<p className="text-xs uppercase tracking-[0.22em] text-gold mt-3">Attire: {e.attire}</p>}
                <p className="italic mt-3 text-champagne/95 max-w-md mx-auto">{e.text}</p>
              </Reveal>
            ))}
          </div>

          {i<groups.length-1&&(
            <motion.div
              initial={still?{scaleY:1}:{scaleY:0}}
              whileInView={{scaleY:1}}
              viewport={{once:true}}
              transition={{duration:1}}
              className="origin-top w-px h-16 bg-gold mx-auto mt-10"
            />
          )}
        </div>
      </div>
    ))}
  </section>
}
