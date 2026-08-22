import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-[#F7F5EF] text-[#171717]">
      <Header />
      
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>

      <footer className="py-8 text-center text-xs text-[#6F6B63] border-t border-[#DDD9D0] bg-[#F7F5EF]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#A88A5A]"></span>
            <span className="text-[#171717] font-medium">Lê Đức Tài — Software Engineer Portfolio</span>
          </div>
          <p className="text-[#6F6B63]">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
