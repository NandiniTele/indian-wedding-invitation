import c from '../weddingConfig'
import {Divider,Reveal} from './Deco'

// "With Best Compliments From": styled like the "With the blessings of" box in FamilySection
export default function ComplimentsSection(){
  const groups=c.compliments||[]
  if(!groups.length)return null
  return <section className="paper px-5 sm:px-8 py-24 text-center">
    <div className="frame max-w-xl mx-auto px-6 py-14 bg-ivory/75">
      <Reveal>
        <h2 className="h">With Best Compliments From</h2>
      </Reveal>
      {groups.map((g,i)=>(
        <Reveal key={g.side} delay={.2*(i+1)}>
          {i>0?<Divider/>:<div className="h-4"/>}
          <h3 className="italic text-maroon/85">{g.side}</h3>
          <p className="text-[18px] mt-1">{g.names}</p>
        </Reveal>
      ))}
    </div>
  </section>
}
