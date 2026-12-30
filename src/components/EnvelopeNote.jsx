import {useState} from 'react'
import {motion,useReducedMotion} from 'framer-motion'
import c from '../weddingConfig'
import {Divider,Reveal,Tilt3D} from './Deco'

export default function EnvelopeNote(){
  const [opened,setOpened]=useState(false)
  const still=useReducedMotion()
  const initials=`${(c.bride||'B')[0]}&${(c.groom||'G')[0]}`

  return <section className="paper px-5 sm:px-8 py-20 text-center overflow-hidden">
    <div className="max-w-2xl mx-auto">
      <Reveal>
        <p className="uppercase tracking-[0.28em] text-xs text-gold mb-2">A Special Note For You</p>
        <h2 className="h !mb-2">Sealed With Love</h2>
        <Divider/>
        <p className="italic text-maroon/80 mb-10">
          {opened?'Tap the seal again to fold the note back.':'Tap the wax seal to open your personal invitation note.'}
        </p>
      </Reveal>

      <Tilt3D max={5} className="env-stage max-w-md mx-auto">
        <div
          role="button"
          tabIndex={0}
          aria-expanded={opened}
          aria-label={opened?'Close wedding invitation note':'Open wedding invitation note'}
          onClick={()=>setOpened(v=>!v)}
          onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setOpened(v=>!v)}}}
          className="relative mx-auto w-full max-w-[360px] h-[250px] sm:h-[270px] cursor-pointer select-none preserve-3d focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold rounded-xl"
        >
          {/* Envelope back body */}
          <div className="velvet absolute inset-0 rounded-xl border-2 border-gold/70 shadow-[0_26px_60px_-14px_rgba(38,5,17,0.65)]"/>

          {/* Rising 3D letter card */}
          <motion.div
            initial={false}
            animate={opened
              ? {y:still?-12:-54,scale:1,rotateX:0,opacity:1}
              : {y:8,scale:.93,rotateX:8,opacity:.96}}
            transition={{duration:still?0:.75,ease:[.22,1,.36,1]}}
            style={{transformPerspective:1000,transformStyle:'preserve-3d'}}
            className={`env-card absolute inset-x-4 top-4 bottom-4 rounded-lg bg-gradient-to-b from-[#fffdf7] to-[#f4e6cb] border border-gold/80 px-5 py-5 text-maroon shadow-2xl flex flex-col justify-center ${opened?'z-30':'z-10'}`}
          >
            <p className="uppercase tracking-[0.24em] text-[10px] text-gold font-semibold">Warmest Blessings</p>
            <p className="font-display italic text-lg sm:text-xl text-maroon mt-2 leading-snug">{c.invite}</p>
            <div className="h-px w-16 bg-gold/60 mx-auto my-3"/>
            <p className="font-display font-semibold text-base sm:text-lg text-deep">{c.dateText}</p>
            {c.venue?.name&&<p className="text-xs text-maroon/75 mt-1">{c.venue.name}</p>}
          </motion.div>

          {/* Envelope front pocket */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[58%] z-20 rounded-b-xl border-t border-gold/60 bg-gradient-to-b from-[#66172d] to-[#3f091d] shadow-[0_-6px_22px_rgba(0,0,0,0.35)]"
            style={{clipPath:'polygon(0 0, 50% 34%, 100% 0, 100% 100%, 0 100%)'}}
          />

          {/* Hinged 3D top flap */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{rotateX:opened?180:0}}
            transition={{duration:still?0:.72,ease:[.36,0,.14,1]}}
            style={{transformOrigin:'top center',transformStyle:'preserve-3d'}}
            className={`env-flap absolute inset-x-0 top-0 h-[56%] ${opened?'z-10':'z-20'}`}
          >
            <div
              className="backface-hidden absolute inset-0 rounded-t-xl border-b-2 border-gold/70 bg-gradient-to-b from-[#7a1f38] to-[#4e0c22] shadow-lg"
              style={{clipPath:'polygon(0 0, 100% 0, 50% 100%)'}}
            />
            <div
              className="backface-hidden absolute inset-0 rounded-t-xl bg-gradient-to-b from-[#43091c] to-[#5e122b]"
              style={{transform:'rotateX(180deg)',clipPath:'polygon(0 0, 100% 0, 50% 100%)'}}
            />
          </motion.div>

          {/* Interactive 3D Wax Seal */}
          <motion.span
            animate={opened?{scale:.86,y:92}:{scale:[1,1.06,1],y:0}}
            transition={opened?{duration:.45}:{duration:2.6,repeat:Infinity,ease:'easeInOut'}}
            className="wax-seal absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2 z-40 w-14 h-14 rounded-full border border-champagne/80 flex items-center justify-center font-display font-bold text-sm tracking-wider text-deep"
          >
            {initials}
          </motion.span>
        </div>
      </Tilt3D>
    </div>
  </section>
}
