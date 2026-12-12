import c from '../weddingConfig'; import {Divider,Reveal} from './Deco'
export default function FamilySection(){return <section className="paper px-6 py-24 text-center"><div className="frame max-w-xl mx-auto px-6 py-14"><Reveal><h2 className="h">With the blessings of</h2></Reveal>
{c.families.map((f,i)=><Reveal key={f.title} delay={.25*(i+1)}>{i>0?<Divider/>:<div className="h-8"/>}<h3 className="italic">{f.title}</h3><p className="font-display text-3xl my-2">{f.parents}</p><p>{f.line}</p></Reveal>)}</div></section>}
