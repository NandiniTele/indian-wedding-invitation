import {useEffect,useRef,useState} from 'react'; import {X,ChevronLeft,ChevronRight} from 'lucide-react'; import {motion} from 'framer-motion'; import c from '../weddingConfig'; import {Reveal} from './Deco'
export default function PhotoGallery(){const [n,set]=useState(null),d=useRef(),x=useRef(0),len=c.photos.length
useEffect(()=>{n!==null&&!d.current.open&&d.current.showModal()},[n])
if(!len&&!c.video)return null
const step=k=>set(v=>(v+k+len)%len)
return <section className="paper px-5 py-20 text-center max-w-4xl mx-auto"><h2 className="h mb-10">Our moments</h2><div className="columns-2 md:columns-3 gap-5">
{c.photos.map((p,i)=><Reveal key={p} delay={i%3*.15} className="mb-5 break-inside-avoid"><button onClick={()=>set(i)} aria-label={`Open photo ${i+1}`} className="frame block w-full p-1 shadow-xl group"><span className="block overflow-hidden"><img src={p} alt={`Photo ${i+1}`} loading="lazy" className="w-full transition duration-700 group-hover:scale-110"/></span></button></Reveal>)}</div>
{c.video&&<video src={c.video} controls playsInline className="w-full mt-10 rounded-lg"/>}
<dialog ref={d} onClose={()=>set(null)} onKeyDown={e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)}} onTouchStart={e=>x.current=e.touches[0].clientX} onTouchEnd={e=>{const m=e.changedTouches[0].clientX-x.current;if(Math.abs(m)>50)step(m<0?1:-1)}} className="bg-transparent backdrop:bg-black/90 text-center">
{n!==null&&<motion.img key={n} initial={{opacity:0}} animate={{opacity:1}} src={c.photos[n]} alt={`Photo ${n+1}`} className="max-h-[75vh] max-w-full mx-auto"/>}
<div className="flex justify-center gap-4 mt-3">{[['Previous photo',ChevronLeft,()=>step(-1)],['Close photo',X,()=>d.current.close()],['Next photo',ChevronRight,()=>step(1)]].map(([l,I,f])=><button key={l} aria-label={l} onClick={f} className="btn !p-3"><I/></button>)}</div></dialog></section>}
