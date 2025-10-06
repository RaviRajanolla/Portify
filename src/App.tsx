import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';

import Skills from './components/Skills';

function App() {
  return (
    <div className="bg-emerald-base text-text-primary overflow-x-hidden">
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <About />
         <Skills />
        <Projects /> 
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;