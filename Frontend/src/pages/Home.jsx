import React from 'react'
import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import Aboutus from './Aboutus'
import Services from './Services'
import Teams from './Teams'
import Reservation from './Reservation'
import OurMenu from './OurMenu'
import Qualities from './Qualities'

function Home() {
  return (
    <>
    

      <Aboutus />
      <Qualities />


      <OurMenu />
      <Services />
      <Teams />
      < Reservation />

    </>
  )
}

export default Home