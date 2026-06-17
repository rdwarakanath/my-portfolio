import { useState, useEffect } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';

function App() {
  const [loading, setLoading] = useState(true);

  // Lock scrolling while loader is active
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      // Small delay to ensure DOM is ready for ScrollTrigger calculation
      setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
      }, 100);
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [loading]);

  return (
    <div className="relative">
      <Loader onComplete={() => setLoading(false)} />
      
      {/* Hide content visually until loader finishes to prevent FOUC/scroll jumps, 
          but keep it in DOM so ScrollTrigger can measure it */}
      <div style={{ opacity: loading ? 0 : 1, transition: 'opacity 0.4s ease' }}>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Achievements />
        </main>
        <Contact />
      </div>
    </div>
  );
}

export default App;
