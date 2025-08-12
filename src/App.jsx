import React from 'react'
import { ThemeProvider } from './contexts/ThemeContext'
import Header from './components/Header'
import Hero from './components/Hero'
import Education from './components/Education'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
  return (
    <ThemeProvider>
      <div id="app">
        <Header />
        <div className="main-content">
          <Hero />
          <Education />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </div>
      </div>
    </ThemeProvider>
  )
}

export default App
