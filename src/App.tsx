import React, { useEffect } from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Skills } from './components/Skills';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { AmbientCursor } from './components/effects/AmbientCursor';
import { TechMarquee } from './components/effects/TechMarquee';

// Scroll to the section in the URL hash on first load.
// Needed for deep links coming from the Gallery site (e.g. /My_Prof/#contact),
// because React renders after the browser's native anchor jump.
function scrollToUrlHash() {
  const hash = window.location.hash;
  if (!hash) return;
  const id = hash.replace('#', '');
  const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let attempts = 0;
  const timer = setInterval(() => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });
      clearInterval(timer);
    } else if (++attempts >= 20) {
      clearInterval(timer);
    }
  }, 150);
}

function App() {
  useEffect(() => {
    scrollToUrlHash();
  }, []);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
          <Header />
          <main>
            <Hero />
            <TechMarquee />
            <Skills />
            <Portfolio />
            <Contact />
          </main>
          <Footer />
          <FloatingWhatsApp />
          <AmbientCursor />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;