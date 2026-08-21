import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-background text-textMain">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="py-6 text-center text-textMuted border-t border-surface mt-20">
        <p>© {new Date().getFullYear()} Lê Đức Tài. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
