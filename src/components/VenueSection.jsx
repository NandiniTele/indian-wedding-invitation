import {MapPin} from 'lucide-react'; import c from '../weddingConfig'; import {Reveal,Divider} from './Deco'
export default function VenueSection(){const q=encodeURIComponent(c.venue.mapQuery||`${c.venue.name}, ${c.venue.address}`)
return <section className="velvet px-6 py-20 text-center"><Reveal className="max-w-2xl mx-auto">
<svg viewBox="0 0 200 80" className="w-64 mx-auto mb-6" fill="none" stroke="#c5a05a" strokeWidth="1.5" aria-hidden="true"><path d="M5 78H195M20 78V42H55V78M145 78V42H180V78M55 78V32H145V78M70 32C70 14 90 14 100 4C110 14 130 14 130 32M20 42Q37 20 55 42M145 42Q163 20 180 42M85 78V58Q100 38 115 58V78"/></svg>
<h2 className="h">{c.venue.name}</h2><Divider dark/><p className="text-champagne/90">{c.venue.address}</p>
<div className="frame my-8 p-2"><iframe title="Venue map" loading="lazy" className="w-full h-72 block" src={`https://maps.google.com/maps?q=${q}&z=${c.venue.mapZoom||14}&output=embed`}/></div>
<a className="btn" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`}><MapPin size={18}/>Get directions</a></Reveal></section>}
