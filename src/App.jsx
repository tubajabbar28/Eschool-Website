import React from 'react';
import {Route, Routes} from 'react-router-dom';
import Home from './pages/home';
import About from './pages/About';
import Contact from './pages/Contact';
import Courses from './pages/Courses';
import Gallery from './pages/Gallery';
import Usestate from './pages/Usestate';
const App = () => {
  return (
    <>
   
  
     
   <Routes>
    
    <Route path='/' element={<Home />}/>
    <Route path='/About' element={<About/>}/>
    <Route path='/Contact' element={<Contact/>}/>
    <Route path='/Courses'element={<Courses/>}/>
    <Route path='/Gallery'element={<Gallery/>}/>
    <Route path='/usestate'element={<Usestate/>}/>
    
   
     
   </Routes>
   
    </>
  )
}

export default App