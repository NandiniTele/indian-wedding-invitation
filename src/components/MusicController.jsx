import {useState} from 'react'; import {Volume2,VolumeX,Play,Pause} from 'lucide-react'; import c from '../weddingConfig'
let audio,ctx,gain,n=0
export function startMusic(){
 if(c.music){if(!audio){audio=new Audio(c.music);audio.loop=true;audio.volume=.55}audio.play().catch(()=>{});return}
 ctx=new (window.AudioContext||window.webkitAudioContext)();gain=ctx.createGain();gain.connect(ctx.destination)
 const notes=[261.6,293.7,329.6,392,440,392,329.6,293.7]
 setInterval(()=>{if(ctx.state!=='running')return;[notes[n++%8],130.8].forEach(f=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
  o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.001,t+2);o.connect(g).connect(gain);o.start();o.stop(t+2)})},900)}
export default function MusicController(){const [mute,setM]=useState(false),[on,setOn]=useState(true)
const toggle=()=>{if(audio)on?audio.pause():audio.play();if(ctx)on?ctx.suspend():ctx.resume();setOn(!on)}
const flip=()=>{if(audio)audio.muted=!mute;if(gain)gain.gain.value=mute?1:0;setM(!mute)}
return <div className="fixed right-3 bottom-3 z-40 flex items-center gap-2 rounded-full bg-deep/90 border border-gold text-champagne px-2 py-1">
{on&&!mute&&<span className="bars flex items-end gap-0.5 h-4 ml-2" aria-hidden="true"><i/><i style={{animationDelay:'-.5s'}}/><i style={{animationDelay:'-.2s'}}/></span>}
<button onClick={toggle} aria-label={on?'Pause music':'Play music'} className="p-3">{on?<Pause size={20}/>:<Play size={20}/>}</button>
<button onClick={flip} aria-label={mute?'Unmute music':'Mute music'} className="p-3">{mute?<VolumeX size={20}/>:<Volume2 size={20}/>}</button></div>}
