import {useEffect,useState} from 'react'
import {motion,useReducedMotion} from 'framer-motion'
import c from '../weddingConfig'
import {Tilt3D} from './Deco'

export default function Countdown(){
  const [now,set]=useState(Date.now())
  const still=useReducedMotion()

  useEffect(()=>{
    const i=setInterval(()=>set(Date.now()),1000)
    return()=>clearInterval(i)
  },[])

  const s=Math.max(0,Math.floor((new Date(c.date)-now)/1000))
  if(!s)return <p className="mt-6">The celebrations have begun.</p>

  const units=[
    ['days',s/86400],
    ['hours',s/3600%24],
    ['minutes',s/60%60],
    ['seconds',s%60],
  ]

  return <div className="flex justify-center gap-3 sm:gap-5 mt-10" style={{perspective:900}}>
    {units.map(([l,v])=>{
      const val=Math.floor(v)
      return <Tilt3D key={l} max={10}>
        <div className="frame rounded-t-full w-16 sm:w-24 pt-7 pb-3 bg-deep shadow-[0_14px_34px_rgba(16,2,8,0.6),0_0_28px_#c5a05a55]">
          <motion.b
            key={val}
            initial={still?{opacity:1}:{rotateX:-70,y:-8,opacity:0,transformPerspective:700}}
            animate={{rotateX:0,y:0,opacity:1}}
            transition={{duration:.45,ease:[.22,1,.36,1]}}
            className="block font-display font-semibold text-3xl sm:text-5xl tabular-nums"
          >
            {val}
          </motion.b>
          <span className="text-sm text-champagne">{l}</span>
        </div>
      </Tilt3D>
    })}
  </div>
}
