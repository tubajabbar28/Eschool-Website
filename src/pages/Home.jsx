import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Cards from '../components/Cards'
import AboutUs from '../components/Aboutus'
import Cafeteria from '../components/Cafeteria'
import Footer from '../components/Footer'
import Dashboard from '../components/Dashboard'

const Home = () => {
  return (
   <>
   <Navbar name='Laiba' blog='laiba -ka-prop'/>
    <Hero/>
    <Cards/>
    <AboutUs/>
    <Cafeteria/>
    <Dashboard/>
    <Footer/>
   </>
  )
}

export default Home
