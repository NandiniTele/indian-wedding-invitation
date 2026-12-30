import {useEffect,useRef,useState} from 'react'
import {X,ChevronLeft,ChevronRight} from 'lucide-react'
import {motion,useReducedMotion} from 'framer-motion'
import c from '../weddingConfig'
import {Divider,Reveal,Tilt3D} from './Deco'

const normalize=p=>typeof p==='string'?{src:p,caption:'',theme:''}:p

export default function PhotoGallery(){
  const [n,set]=useState(null)
  const d=useRef(null)
  const x=useRef(0)
  const still=useReducedMotion()
  const items=(c.photos||[]).map(normalize)
  const len=items.length
  const cfg=c.gallery||{}

  useEffect(()=>{
    if(n!==null&&d.current&&!d.current.open)d.current.showModal()
  },[n])

  if(!len)return null

  const step=k=>set(v=>(v+k+len)%len)
  const current=n!==null?items[n]:null

  return <section className="paper px-4 sm:px-8 py-24 text-center">
    <div className="max-w-6xl mx-auto">
      <Reveal>
        <p className="uppercase tracking-[0.28em] text-xs text-gold mb-2">Editorial Showcase</p>
        <h2 className="h !mb-2">{cfg.title||'Pre-wedding moments'}</h2>
        <Divider/>
        {cfg.subtitle&&<p className="italic text-maroon/80 max-w-xl mx-auto mb-12">{cfg.subtitle}</p>}
      </Reveal>

      <div className="columns-2 md:columns-3 gap-4 sm:gap-6">
        {items.map((p,i)=>(
          <Reveal key={p.src} delay={(i%3)*.12} className="mb-4 sm:mb-6 break-inside-avoid">
            <Tilt3D max={7}>
              <button
                type="button"
                onClick={()=>set(i)}
                aria-label={`Open photo ${i+1}${p.caption?`: ${p.caption}`:''}`}
                className="frame block w-full p-1.5 bg-ivory text-left shadow-xl group transition hover:shadow-2xl"
              >
                <span className="block relative overflow-hidden rounded-sm">
                  <img
                    src={p.src}
                    alt={p.caption||`Pre-wedding photo ${i+1}`}
                    loading="lazy"
                    className="w-full h-auto block transition duration-700 group-hover:scale-105"
                  />
                  {p.theme&&(
                    <span className="absolute top-3 left-3 bg-deep/80 backdrop-blur-sm text-champagne border border-gold/50 text-[10px] sm:text-xs uppercase tracking-[0.18em] px-2.5 py-1 rounded-full">
                      {p.theme}
                    </span>
                  )}
                </span>
                {cfg.showCaptions!==false&&p.caption&&(
                  <span className="block px-2 pt-2.5 pb-1 text-xs sm:text-sm italic text-maroon/85 leading-snug">
                    {p.caption}
                  </span>
                )}
              </button>
            </Tilt3D>
          </Reveal>
        ))}
      </div>
    </div>

    <dialog
      ref={d}
      onClose={()=>set(null)}
      onClick={e=>{if(e.target===d.current)d.current.close()}}
      onKeyDown={e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)}}
      onTouchStart={e=>{x.current=e.touches[0].clientX}}
      onTouchEnd={e=>{const m=e.changedTouches[0].clientX-x.current;if(Math.abs(m)>50)step(m<0?1:-1)}}
      className="bg-transparent backdrop:bg-black/90 text-center max-w-4xl w-[94vw] p-2 sm:p-4 overflow-visible"
    >
      {current&&(
        <div className="relative">
          <motion.img
            key={n}
            initial={still?{opacity:1}:{opacity:0,scale:.94,rotateX:10,transformPerspective:1000}}
            animate={{opacity:1,scale:1,rotateX:0}}
            transition={{duration:.35,ease:[.22,1,.36,1]}}
            src={current.src}
            alt={current.caption||`Photo ${n+1}`}
            className="max-h-[72vh] max-w-full mx-auto rounded-lg border border-gold/60 shadow-2xl"
          />
          <div className="mt-4 text-ivory">
            {current.theme&&<span className="uppercase tracking-[0.22em] text-xs text-gold block">{current.theme}</span>}
            {current.caption&&<p className="italic text-champagne mt-1 text-base sm:text-lg">{current.caption}</p>}
            <p className="text-xs text-ivory/60 mt-1 tabular-nums">{n+1} / {len}</p>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            {[
              ['Previous photo',ChevronLeft,()=>step(-1)],
              ['Close photo',X,()=>d.current.close()],
              ['Next photo',ChevronRight,()=>step(1)],
            ].map(([l,I,f])=>(
              <button key={l} type="button" aria-label={l} onClick={f} className="btn !p-3">
                <I/>
              </button>
            ))}
          </div>
        </div>
      )}
    </dialog>
  </section>
}
