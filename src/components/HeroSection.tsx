import React from 'react';
import { FileDown, MessageSquare, ArrowUpRight, MapPin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenCv: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenCv }) => {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center pt-28 pb-20 lg:pt-32 lg:pb-24 overflow-hidden"
    >
      {/* Subtle Editorial Ambient Accent */}
      <div className="absolute -top-24 right-0 w-[520px] h-[520px] bg-[#8F1265]/8 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 -left-24 w-[420px] h-[420px] bg-[#FCEAF6]/70 rounded-full blur-[120px] pointer-events-none hero-glow-left" />

      {/* Clean Architectural Grid Overlay */}
      <div className="absolute inset-0 bg-grid-blue-pattern opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Split Hero: Left Content / Right Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-14 lg:mb-16">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1">
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#8F1265]/25 bg-[#FCEAF6] mb-7 shadow-[0_4px_16px_rgba(143,18,101,0.08)]">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8F1265] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8F1265]"></span>
              </span>
              <span className="font-mono text-[11px] sm:text-xs text-[#140E1A] tracking-wider uppercase font-semibold">
                ICT &bull; SENIOR IT LEADERSHIP
              </span>
              <span className="w-px h-3 bg-[#C8B8DA]" />
              <span className="font-mono text-[11px] sm:text-xs text-[#8F1265] tracking-wider uppercase font-bold">
                DUBAI, UAE
              </span>
            </div>

            {/* Headline */}
            <h1
              id="hero-name-heading"
              className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] text-[#140E1A] mb-5 leading-[1.03] tracking-[-0.03em]"
            >
              Shariful
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8F1265] via-[#B81D84] to-[#E04CB0] hero-name-accent">
                Rayhan
              </span>
            </h1>

            {/* Roles */}
            <p className="text-xs sm:text-[13px] uppercase tracking-[0.16em] text-[#8F1265] font-mono font-semibold mb-5">
              Full-Stack Developer &bull; Network Engineer &bull; IT Specialist
            </p>

            {/* Bio */}
            <p className="max-w-xl mx-auto lg:mx-0 text-base sm:text-[17px] text-[#4D3F59] leading-[1.7] mb-9 font-normal">
              Senior IT Professional providing Senior IT Leadership at ICT International LLC in Dubai. Architecting mission-critical IT infrastructure, enterprise networks, and modern full-stack web applications.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5">
              <a
                id="hero-contact-me-btn"
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#8F1265] hover:bg-[#6E0A4C] text-white font-semibold py-3.5 px-7 rounded-xl text-center tracking-wide text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_10px_28px_rgba(143,18,101,0.28)] hover:shadow-[0_14px_34px_rgba(143,18,101,0.38)] hover:-translate-y-0.5 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 shrink-0" />
                <span>Contact Me</span>
                <span className="font-mono text-xs text-[#FCEAF6] opacity-95">(+971 52 124 6594)</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>

              <button
                id="hero-download-cv-btn"
                onClick={onOpenCv}
                type="button"
                className="border border-[#C8B8DA] hover:border-[#8F1265] bg-[#FFFFFF] hover:bg-[#FCEAF6] text-[#140E1A] font-semibold py-3.5 px-7 rounded-xl text-center tracking-wide text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(20,14,26,0.04)] hover:-translate-y-0.5 cursor-pointer"
              >
                <FileDown className="w-4 h-4 text-[#8F1265] shrink-0" />
                <span>Download CV</span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#FCEAF6] text-[#8F1265] border border-[#8F1265]/30 uppercase font-semibold">
                  PDF
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative w-full max-w-[320px] sm:max-w-[370px] lg:max-w-[400px] group">
              {/* Subtle Offset Accent Backing */}
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#8F1265]/20 via-[#FCEAF6]/50 to-transparent blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="absolute -bottom-3 -right-3 w-full h-full rounded-[1.75rem] border border-[#8F1265]/25 pointer-events-none transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />

              {/* Portrait Card */}
              <div className="relative rounded-[1.75rem] overflow-hidden border border-[#E2D8EC] bg-[#FFFFFF] shadow-[0_24px_60px_rgba(20,14,26,0.14)] aspect-[4/5]">
                <img
                  src="/Rayhan.jpg"
                  alt="Shariful Islam Rayhan - Senior IT Leadership, Dubai"
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {/* Subtle bottom gradient for crisp badge readability */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#140E1A]/65 via-[#140E1A]/15 to-transparent pointer-events-none" />

                {/* Minimal Editorial Badge */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/90 backdrop-blur-md border border-[#E2D8EC] shadow-sm portrait-badge">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0D6B4A] shrink-0 ring-4 ring-[#0D6B4A]/20" />
                    <span className="font-mono text-[11px] font-semibold text-[#140E1A] truncate">
                      Available for Projects
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#8F1265] shrink-0">
                    <MapPin className="w-3 h-3" />
                    DXB
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Engineering Telemetry Bento Strip (flush with full hero width) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {PERSONAL_INFO.stats.map((stat, idx) => (
            <div
              key={idx}
              className="interactive-card bg-[#FFFFFF] border border-[#E2D8EC] hover:border-[#8F1265]/50 rounded-2xl p-5 shadow-[0_6px_22px_rgba(20,14,26,0.04)] hover:shadow-[0_14px_30px_rgba(143,18,101,0.10)] hover:-translate-y-0.5 transition-all duration-250 text-left group"
            >
              <div className="text-[11px] uppercase font-semibold text-[#8F1265] mb-1.5 tracking-wider font-mono">
                {stat.label}
              </div>
              <div className="font-display font-bold text-2xl sm:text-3xl text-[#140E1A] transition-colors">
                {stat.value}
              </div>
              <div className="text-xs text-[#6E5E7A] mt-1 font-mono">
                {stat.sub}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Subtle Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C8B8DA] to-transparent" />
    </section>
  );
};
