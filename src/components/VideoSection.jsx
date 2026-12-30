import {useRef,useState} from 'react'
import {Play} from 'lucide-react'
import {motion,useReducedMotion} from 'framer-motion'
import c from '../weddingConfig'
import {Divider,Reveal,Tilt3D,Toran} from './Deco'

export default function VideoSection(){
  const [playing,setPlaying]=useState(false)
  const vidRef=useRef(null)
  const still=useReducedMotion()

  if(!c.video)return null

  const startPlay=()=>{
    setPlaying(true)
    requestAnimationFrame(()=>{
      vidRef.current?.play().catch(()=>{})
    })
  }

  return <section className="velvet relative overflow-hidden">
    <Toran/>
    <div className="px-5 sm:px-8 py-24 max-w-5xl mx-auto text-center">
      <Reveal>
        <p className="uppercase tracking-[0.28em] text-xs text-champagne/80 mb-2">Cinema</p>
        <h2 className="h !mb-2 shimmer-gold">{c.videoTitle||'The Pre-Wedding Film'}</h2>
        <Divider dark/>
        {c.videoSubtitle&&<p className="italic text-champagne/90 max-w-lg mx-auto mb-12">{c.videoSubtitle}</p>}
      </Reveal>

      <Tilt3D max={4}>
        <motion.div
          initial={still?{opacity:1}:{opacity:0,y:28,scale:.98,rotateX:10,transformPerspective:1100}}
          whileInView={{opacity:1,y:0,scale:1,rotateX:0}}
          viewport={{once:true,amount:.2}}
          transition={{duration:1,ease:[.22,1,.36,1]}}
          className="frame p-2 sm:p-3 bg-deep/75 rounded-xl lux-card"
        >
        <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
          {!playing?(
            <button
              type="button"
              onClick={startPlay}
              aria-label={`Play ${c.videoTitle||'pre-wedding film'}`}
              className="group relative w-full h-full block text-left focus-visible:outline-none"
            >
              {c.videoPoster?(
                <img
                  src={c.videoPoster}
                  alt={c.videoTitle||'Pre-wedding film poster'}
                  loading="lazy"
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                />
              ):(
                <div className="w-full h-full bg-gradient-to-br from-maroon via-deep to-black"/>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/20 transition group-hover:bg-black/35"/>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-ivory p-4">
                <span className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-gold bg-deep/80 backdrop-blur-sm flex items-center justify-center shadow-[0_0_36px_rgba(197,160,90,.55)] transition duration-300 group-hover:scale-110 group-hover:bg-maroon">
                  <Play size={34} className="text-champagne fill-champagne ml-1"/>
                </span>
                <span className="mt-5 font-display text-2xl sm:text-3xl tracking-wide text-champagne">Watch Film</span>
              </div>
            </button>
          ):(
            <video
              ref={vidRef}
              src={c.video}
              poster={c.videoPoster||undefined}
              controls
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
          )}
        </div>
        </motion.div>
      </Tilt3D>
    </div>
  </section>
}
