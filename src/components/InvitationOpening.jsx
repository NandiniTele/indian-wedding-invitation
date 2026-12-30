import {useState} from 'react'
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion'
import c from '../weddingConfig'
import {Mandala,Ambient,Tilt3D} from './Deco'
import {startMusic} from './MusicController'

export default function InvitationOpening({open,onOpen}){
  const still=useReducedMotion()
  const [go,setGo]=useState(false)

  const enter=()=>{
    if(go)return
    setGo(true)
    startMusic()
    setTimeout(onOpen,still?0:850)
  }

  const name=(t,d)=><motion.span
    className="block"
    initial={still?{opacity:1}:{opacity:0,y:22,rotateX:24,filter:'blur(8px)',transformPerspective:900}}
    animate={{opacity:1,y:0,rotateX:0,filter:'blur(0px)'}}
    transition={{delay:d,duration:1.15,ease:[.22,1,.36,1]}}
  >{t}</motion.span>

  return <AnimatePresence>
    {!open&&<motion.div
      key="o"
      style={{perspective:1400,transformStyle:'preserve-3d'}}
      className="fixed inset-0 z-50 overflow-hidden"
      exit={{opacity:.99}}
      transition={{duration:1.95}}
    >
      {[-1,1].map(s=>(
        <motion.div
          key={s}
          initial={false}
          exit={still?{opacity:0}:{rotateY:s<0?-102:102,x:s*18+'%',opacity:.2}}
          transition={{duration:1.85,ease:[.65,0,.2,1]}}
          style={{
            transformOrigin:s<0?'left center':'right center',
            transformStyle:'preserve-3d',
            backfaceVisibility:'hidden',
          }}
          className={`velvet absolute inset-y-0 w-1/2 overflow-hidden border-gold ${s<0?'left-0 border-r-4':'right-0 border-l-4'} border-double shadow-[0_0_80px_rgba(0,0,0,0.85)]`}
        >
          <div className={`absolute top-1/2 -translate-y-1/2 w-[120vmin] h-[120vmin] opacity-30 ${s<0?'-right-[60vmin]':'-left-[60vmin]'}`}>
            <Mandala className="spin w-full h-full"/>
          </div>
        </motion.div>
      ))}

      <Ambient/>

      <motion.div
        exit={still?{opacity:0}:{opacity:0,scale:1.12,z:120,rotateX:-8}}
        transition={{duration:.85,ease:[.22,1,.36,1]}}
        style={{perspective:1200,transformStyle:'preserve-3d'}}
        className="relative h-full overflow-y-auto flex text-ivory text-center p-6"
      >
        <Tilt3D max={8} className="m-auto w-full max-w-sm">
          <motion.div
            initial={still?{opacity:1}:{opacity:0,y:24,rotateX:14,scale:.95,transformPerspective:1000}}
            animate={{
              opacity:1,
              y:0,
              rotateX:0,
              scale:1,
              boxShadow:go?'0 0 95px 24px #c5a05a':'0 24px 70px rgba(16,2,8,.7), 0 0 32px 0 #c5a05a44',
            }}
            transition={{duration:1,ease:[.22,1,.36,1]}}
            className="frame bg-deep/95 rounded-t-[999px] px-6 pt-16 pb-10 w-full preserve-3d"
          >
            <div className="wax-seal w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center border border-champagne/70 text-deep font-display font-bold text-lg" aria-hidden="true">
              ✦
            </div>
            <p className="font-display italic text-champagne text-lg sm:text-xl tracking-wide">You are invited to the wedding of</p>
            <h1 className="bride-groom-names text-4xl sm:text-5xl my-4 text-champagne drop-shadow-[0_2px_14px_rgba(232,214,172,0.45)]">
              {name(c.bride,.4)}
              {name(<span className="font-display italic font-medium text-2xl sm:text-3xl text-gold my-1">&amp;</span>,.9)}
              {name(c.groom,1.3)}
            </h1>
            <p className="font-display text-xl sm:text-2xl tracking-wider text-champagne/95">{c.dateText}</p>
            <button
              onClick={enter}
              className="btn !bg-gradient-to-r from-champagne to-gold !text-deep font-semibold tracking-wide mt-7"
            >
              Enter invitation
            </button>
          </motion.div>
        </Tilt3D>
      </motion.div>

      {go&&!still&&[...Array(28)].map((_,i)=>(
        <motion.i
          key={i}
          className="absolute left-1/2 top-1/2 w-2.5 h-2.5 rounded-full bg-champagne shadow-[0_0_10px_#c5a05a]"
          style={{transformPerspective:800}}
          animate={{
            x:Math.cos(i)*(90+i*10),
            y:Math.sin(i)*(90+i*10),
            rotateX:360,
            rotateY:240,
            scale:[1,1.35,0],
            opacity:0,
          }}
          transition={{duration:1.4,ease:'easeOut'}}
        />
      ))}
    </motion.div>}
  </AnimatePresence>
}
