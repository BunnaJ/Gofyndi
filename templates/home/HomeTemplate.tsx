import React from 'react'
import FirstSection from '@/components/sections/FirstSection'
import SecondSection from '@/components/sections/SecondSection'
import ThirdSection from '@/components/sections/ThirdSection'
import FourthSection from '@/components/sections/Forth'
import Footer from '@/components/sections/Footer'
import MapSection from '@/components/sections/MapSection'
export default function HomeTemplate() {
  return (
    <div>
     <FirstSection/>
     <SecondSection/>
     <ThirdSection/>
     <FourthSection/>
      <MapSection/>
     <Footer/>
    </div>
  )
}
