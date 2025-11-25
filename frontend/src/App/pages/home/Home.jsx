import React from 'react'
import Navbar from '../../components/Navbar'
import Hero from './Hero'
import CategoriesSection from './CategoriesSection'
// import LatestPosts from './LatestPosts'
import AboutSection from './AboutSection'
import Testimonials from './Testimonials'
import Footer from '../../components/Footer'
// import Blogcard from '../categories/others/Blogcard'
import LatestPosts from './LatestPosts'

function Home() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <CategoriesSection/>
      <LatestPosts/>
      <AboutSection/>
      <Testimonials/>
      <Footer/>
    </div>
  )
}

export default Home
