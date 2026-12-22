import {useState} from 'react'; import {Volume2,VolumeX} from 'lucide-react'; import c from '../weddingConfig'
let audio,ctx,gain,n=0
export function startMusic(){
 if(c.music){audio=new Audio(c.music);audio.loop=true;audio.volume=.5;audio.play().catch(()=>{});return}
 ctx=new (window.AudioContext||window.webkitAudioContext)();gain=ctx.createGain();gain.connect(ctx.destination)
 const notes=[261.6,293.7,329.6,392,440,392,329.6,293.7]
 setInterval(()=>{if(ctx.state!=='running')return;[notes[n++%8],130.8].forEach(f=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
  o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+2);o.connect(g).connect(gain);o.start();o.stop(t+2)})},900)}
// Single round mute/unmute button in the bottom-right corner (music keeps playing underneath)
export default function MusicController(){const [mute,setM]=useState(false)
const flip=()=>{if(audio)audio.muted=!mute;if(gain)gain.gain.value=mute?1:0;setM(!mute)}
return <button onClick={flip} aria-label={mute?'Unmute music':'Mute music'} aria-pressed={mute}
 className="fixed right-3 bottom-3 z-40 grid place-items-center w-12 h-12 rounded-full bg-deep/90 border border-gold text-champagne shadow-lg">
 {mute?<VolumeX size={20}/>:<Volume2 size={20}/>}</button>}
