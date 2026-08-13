import { useEffect, useState } from 'react';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Features from './components/Features';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#faf8ff] text-slate-800 overflow-x-hidden selection:bg-fuchsia-300 selection:text-slate-900">
      <NavBar scrolled={scrolled} />
      <main>
        <Hero />
        <Features />
        <About />
        <Contact />
      </main>
      <footer className="py-10 text-center text-xs text-slate-400 tracking-widest uppercase border-t border-slate-200/60">
        <p>Crafted with love. Not affiliated with Taylor Swift.</p>
      </footer>
    </div>
  );
}

export default App;