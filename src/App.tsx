import React, { useState } from 'react';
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

export default function App() {
  const [isCvOpen, setIsCvOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#0F0914] text-[#CBBBD9] selection:bg-[#8F1265] selection:text-white antialiased font-sans">
      {/* Interactive Custom Cursor */}
      <CustomCursor />

      {/* Cyber Mesh Background Canvas */}
      <TechBackgroundCanvas />

      {/* Navigation Header */}
      <Navbar onOpenCv={() => setIsCvOpen(true)} />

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

      {/* Footer */}
      <Footer />

      {/* Executive CV Modal (Printable & Downloadable) */}
      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
    </div>
  );
}
