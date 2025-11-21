import React from 'react'
import Hero from '../components/Hero'
import Properties2 from '../components/Properties2'
import Testimonials from '../components/Testimonials'
import Faq from '../components/Faq'
import Start from '../components/Start'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
        <Hero/>
        <Properties2/>
        <Testimonials/>
        <Faq/>
        <Start/>
        <Footer/>
    </div>
  )
}

export default Home