import React, { useEffect, useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { TechBackgroundCanvas } from './components/TechBackgroundCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CvModal } from './components/CvModal';
import { Chatbot } from './components/Chatbot';
import { WhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('rayhan-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
    window.localStorage.setItem('rayhan-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div className="relative min-h-screen bg-[#FAF8FC] text-[#4D3F59] selection:bg-[#8F1265] selection:text-white antialiased font-sans transition-colors duration-300">
      {/* Interactive Custom Cursor */}
      <CustomCursor />

      {/* Subtle Mesh Background Canvas */}
      <TechBackgroundCanvas />

      {/* Navigation Header with Theme Toggle */}
      <Navbar
        onOpenCv={() => setIsCvOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content Sections */}
      <main id="main-content" className="relative z-10">
        <HeroSection onOpenCv={() => setIsCvOpen(true)} />
        <AboutSection />
        <CertificationsSection />
        <ProjectsSection />
        <PricingSection />
        <TestimonialsSection />
        <ContactSection />
      </main>

      {/* Interactive AI Assistant Chatbot (Bottom Left) */}
      <Chatbot />

      {/* Floating Direct WhatsApp Button (Bottom Right) */}
      <WhatsAppButton />

      {/* Footer */}
      <Footer />

      {/* Executive CV Modal (Printable & Downloadable) */}
      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
    </div>
  );
}
