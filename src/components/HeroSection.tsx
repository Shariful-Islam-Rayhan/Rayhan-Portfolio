import React from 'react';
import { FileDown, MessageSquare, ArrowUpRight, ShieldCheck, Terminal, Network, Code2, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenCv: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenCv }) => {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-20 overflow-hidden"
    >
      {/* Subtle Background Glow Spheres */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#8F1265]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-2/3 right-10 w-[350px] h-[350px] bg-[#8F1265]/8 rounded-full blur-[120px] pointer-events-none" />

      {/* Cyber Grid Lines Overlay */}
      <div className="absolute inset-0 bg-grid-blue-pattern opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Status Pill Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#FF4DB8]/30 bg-[#3D1030]/40 mb-8 backdrop-blur-md shadow-[0_0_15px_rgba(59,130,246,0.15)]">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF4DB8] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E04CB0]"></span>
          </span>
          <span className="font-mono text-xs text-[#FAF6FD] tracking-wider uppercase font-semibold">
            ICT &bull; SENIOR IT LEADERSHIP
          </span>
          <span className="w-px h-3 bg-[#372547]" />
          <span className="font-mono text-xs text-[#FF4DB8] tracking-wider uppercase font-bold">
            DUBAI, UAE
          </span>
        </div>

        {/* Headline: Shariful Rayhan in modern sleek typography */}
        <h1
          id="hero-name-heading"
          className="font-display font-extrabold text-5xl sm:text-7xl md:text-8xl text-white mb-6 leading-[1.05] tracking-tight"
        >
          Shariful <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF4DB8] via-[#E04CB0] to-[#FF7ACA]">
            Rayhan
          </span>
        </h1>

        {/* Sub-headline / Professional Roles */}
        <p className="text-xs sm:text-sm uppercase tracking-widest text-[#FF4DB8] font-mono font-semibold mb-5">
          Full-Stack Developer &bull; Network Engineer &bull; IT Specialist
        </p>

        {/* Short Bio Statement in Soft Gray (#CBBBD9) */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#CBBBD9] leading-relaxed mb-10 font-normal">
          Senior IT Professional providing Senior IT Leadership at ICT International LLC in Dubai. Architecting mission-critical IT infrastructure, enterprise networks, and modern full-stack web applications.
        </p>

        {/* Call to Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          {/* CTA 1: Contact Me */}
          <a
            id="hero-contact-me-btn"
            href={PERSONAL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-[#8F1265] hover:bg-[#6E0A4C] text-white font-semibold py-3.5 px-8 rounded-xl text-center tracking-wide text-sm transition-all flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(59,130,246,0.35)] hover:shadow-[0_0_35px_rgba(59,130,246,0.5)] cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Contact Me</span>
            <span className="font-mono text-xs text-[#FCEAF6] opacity-90">(+971 52 124 6594)</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>

          {/* CTA 2: Download CV */}
          <button
            id="hero-download-cv-btn"
            onClick={onOpenCv}
            type="button"
            className="w-full sm:w-auto border border-[#4F3666] hover:border-[#FF4DB8]/80 bg-[#191022]/60 hover:bg-[#241830]/80 text-[#FAF6FD] hover:text-white font-semibold py-3.5 px-8 rounded-xl text-center tracking-wide text-sm transition-all flex items-center justify-center gap-2 cursor-pointer backdrop-blur-sm"
          >
            <FileDown className="w-4 h-4 text-[#FF4DB8]" />
            <span>Download CV</span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#3D1030]/60 text-[#FF4DB8] border border-[#6E0A4C]/40 uppercase">PDF</span>
          </button>
        </div>

        {/* Engineering Telemetry Bento Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-[#191022]/60 border border-[#372547]/80 hover:border-[#FF4DB8]/50 rounded-xl p-5 backdrop-blur-md hover:bg-[#191022]/90 transition-all text-left group"
            >
              <div className="text-xs uppercase font-semibold text-[#FF4DB8] mb-1.5 tracking-wider font-mono">
                {stat.label}
              </div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-white group-hover:text-[#FCEAF6] transition-colors">
                {stat.value}
              </div>
              <div className="text-xs text-[#CBBBD9] mt-1 font-mono">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Subtle Divider with Blue Glow Line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#E04CB0]/40 to-transparent" />
    </section>
  );
};
