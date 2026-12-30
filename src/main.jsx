import React,{useState} from 'react'
import {createRoot} from 'react-dom/client'
import {MotionConfig} from 'framer-motion'
import './index.css'
import {TapBurst} from './components/Effects'
import InvitationOpening from './components/InvitationOpening'
import ScrollTools from './components/ScrollTools'
import {Ambient} from './components/Deco'
import HeroSection,{CountdownBand} from './components/HeroSection'
import EnvelopeNote from './components/EnvelopeNote'
import FamilySection from './components/FamilySection'
import StorySection from './components/StorySection'
import EventTimeline from './components/EventTimeline'
import VenueSection from './components/VenueSection'
import VideoSection from './components/VideoSection'
import PhotoGallery from './components/PhotoGallery'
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
        <EnvelopeNote/>
        <FamilySection/>
        <StorySection/>
        <EventTimeline/>
        <VenueSection/>
        <VideoSection/>
        <PhotoGallery/>
        <RSVPSection/>
      </main>
      <FooterSection/>
      <MusicController/>
    </>}
  </MotionConfig>
}

createRoot(document.getElementById('root')).render(<App/>)
