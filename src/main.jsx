import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {MotionConfig} from 'framer-motion'
import './index.css'
import {TapBurst} from './components/Effects'
import InvitationOpening from './components/InvitationOpening'
import ScrollTools from './components/ScrollTools'
import {Ambient} from './components/Deco'
import HeroSection,{CountdownBand} from './components/HeroSection'
import FamilySection from './components/FamilySection'
import StorySection from './components/StorySection'
import EventsSection from './components/EventsSection'
import ItinerarySection from './components/ItinerarySection'
import ComplimentsSection from './components/ComplimentsSection'
import VenueSection from './components/VenueSection'
import RSVPSection from './components/RSVPSection'
import FooterSection from './components/FooterSection'
import MusicController from './components/MusicController'

function App(){
  const [open,setOpen]=useState(false)
  return <MotionConfig reducedMotion="user">
    <InvitationOpening open={open} onOpen={()=>setOpen(true)}/>
    {open&&<>
      <Ambient/>
      <ScrollTools/>
      <TapBurst/>
      <main>
        <HeroSection/>
        <CountdownBand/>
        <FamilySection/>
        <StorySection/>
        <EventsSection/>
        <ItinerarySection/>
        <ComplimentsSection/>
        <VenueSection/>
        <div className="paper"><RSVPSection/></div>
      </main>
      <FooterSection/>
      <MusicController/>
    </>}
  </MotionConfig>
}

// The plain address goes to /bride-invite/ (the built site does this with a tiny redirect page;
// this covers `npm run dev`, where the app itself is served at the plain address)
if(!/\/(bride|groom)-invite(\/|\/index\.html)?$/.test(location.pathname)){
  location.replace(location.pathname.replace(/\/?(index\.html)?$/,'/')+'bride-invite/'+location.search+location.hash)
}else{
  createRoot(document.getElementById('root')).render(<App/>)
}
