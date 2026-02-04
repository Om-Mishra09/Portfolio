import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero'
import About from './components/About/About'
// import Skills from './components/Skills/Skills' // Skills merged into About
import Experience from './components/Experience/Experience'
import Projects from './components/Projects/Projects'
import Education from './components/Education/Education'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import StarsCanvas from './components/StarBackground'
import './App.css'

function App() {
  return (
    <main className='bg-[#030014] overflow-y-scroll overflow-x-hidden'>
      <StarsCanvas />
      <Navbar />
      <div className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Education />
        <Contact />
        <Footer />
      </div>
    </main>
  )
}

export default App
