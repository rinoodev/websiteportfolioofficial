import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { ThemeProvider } from './context/ThemeContext';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <main className="min-h-screen bg-light dark:bg-dark text-slate-900 dark:text-white transition-colors duration-300">
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Certificates />
        <Education />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </ThemeProvider>
  );
};

export default App;