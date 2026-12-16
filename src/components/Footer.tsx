import React, { useState, useEffect } from 'react';
import { 
  ArrowUp, 
  Linkedin, 
  Instagram, 
  Facebook,
  Github,
  User,
  Youtube,
  Code2,
  Briefcase, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Activity 
} from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const [dubaiTime, setDubaiTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Dubai is UTC+4
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Dubai',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      };
      setDubaiTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getSocialIcon = (name: string) => {
    switch (name) {
      case 'LinkedIn':
        return <Linkedin className="w-4 h-4" />;
      case 'Instagram':
        return <Instagram className="w-4 h-4" />;
      case 'GitHub':
        return <Github className="w-4 h-4" />;
      case 'TikTok':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.79a4.84 4.84 0 0 1-1-.1z" />
          </svg>
        );
      case 'X':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        );
      case 'Medium':
        return (
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
          </svg>
        );
      case 'About.me':
        return <User className="w-4 h-4" />;
      case 'YouTube':
        return <Youtube className="w-4 h-4" />;
      case 'DEV':
        return <Code2 className="w-4 h-4" />;
      case 'Crunchbase':
        return <Briefcase className="w-4 h-4" />;
      case 'Facebook':
      default:
        return <Facebook className="w-4 h-4" />;
    }
  };

  return (
    <footer className="relative bg-[#FAF8FC] border-t border-[#E2D8EC]/80 pt-16 pb-28 sm:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E2D8EC]/80">
          {/* Brand & Bio */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-[#8F1265]/10 border border-[#8F1265]/30 text-white font-display font-bold text-xl shadow-[0_0_15px_rgba(143,18,101,0.2)]">
                R<span className="text-[#8F1265]">.</span>
              </div>
              <div>
                <span className="font-display font-bold text-base text-[#140E1A] block">
                  Shariful Islam Rayhan
                </span>
                <span className="font-mono text-xs text-[#4D3F59]">
                  Operations Lead &bull; ICT International LLC
                </span>
              </div>
            </div>

            <p className="text-[#4D3F59] text-sm leading-relaxed max-w-sm">
              Architecting mission-critical IT infrastructure, Cisco &amp; MikroTik enterprise networks, and modern full-stack web applications based in Dubai, UAE.
            </p>

            {/* Dubai Live Time & Telemetry */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFFFFF]/60 border border-[#E2D8EC] text-xs font-mono text-[#4D3F59]">
                <Clock className="w-3.5 h-3.5 text-[#8F1265]" />
                <span>DUBAI (GST): <strong className="text-[#140E1A] font-semibold">{dubaiTime || 'Loading...'}</strong></span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFFFFF]/60 border border-[#E2D8EC] text-xs font-mono text-[#4D3F59]">
                <span className="w-2 h-2 rounded-full bg-[#8F1265] animate-pulse" />
                <span>SYSTEM STATUS: <span className="text-[#8F1265] font-semibold">100% OPERATIONAL</span></span>
              </div>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-xs text-[#8F1265] uppercase tracking-wider font-semibold">
              // Quick Navigation
            </div>
            <ul className="space-y-2.5 text-xs font-mono text-[#4D3F59]">
              <li>
                <a href="#about" className="hover:text-[#6E0A4C] transition-colors flex items-center gap-1.5">
                  <span className="text-[#8F1265]">&gt;</span> About &amp; Capabilities
                </a>
              </li>
              <li>
                <a href="#credentials" className="hover:text-[#6E0A4C] transition-colors flex items-center gap-1.5">
                  <span className="text-[#8F1265]">&gt;</span> Certifications &amp; Accreditations
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#6E0A4C] transition-colors flex items-center gap-1.5">
                  <span className="text-[#8F1265]">&gt;</span> Portfolio (11 Deployments)
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#6E0A4C] transition-colors flex items-center gap-1.5">
                  <span className="text-[#8F1265]">&gt;</span> Pricing Plans (AED 2k / 5k / 10k)
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-[#6E0A4C] transition-colors flex items-center gap-1.5">
                  <span className="text-[#8F1265]">&gt;</span> Verified Client Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#6E0A4C] transition-colors flex items-center gap-1.5">
                  <span className="text-[#8F1265]">&gt;</span> Contact &amp; WhatsApp Direct
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Direct & Social */}
          <div className="md:col-span-4 space-y-4">
            <div className="font-mono text-xs text-[#8F1265] uppercase tracking-wider font-semibold">
              // Direct Channels
            </div>

            <div className="space-y-2.5 text-xs text-[#4D3F59] font-mono">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#8F1265] shrink-0" />
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-[#140E1A] transition-colors">
                  {PERSONAL_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#8F1265] shrink-0" />
                <a href={PERSONAL_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#140E1A] transition-colors">
                  {PERSONAL_INFO.whatsappNumber} (WhatsApp)
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[#4D3F59]">
                <MapPin className="w-4 h-4 text-[#8F1265] shrink-0" />
                <span>Dubai, United Arab Emirates</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-2">
              <div className="font-mono text-xs text-[#4D3F59] tracking-wider mb-2.5">
                Verified Social Profiles
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="p-2.5 rounded-xl bg-[#FFFFFF]/60 border border-[#E2D8EC] text-[#4D3F59] hover:text-[#140E1A] hover:border-[#8F1265]/50 hover:bg-[#F2ECF8] transition-all"
                    aria-label={`Visit ${social.name} profile`}
                  >
                    {getSocialIcon(social.name)}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#4D3F59]">
          <div>
            &copy; {new Date().getFullYear()} SHARIFUL ISLAM RAYHAN &bull; ICT INTERNATIONAL LLC. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[#4D3F59] text-xs">PROFESSIONAL IT &amp; ENGINEERING SUITE</span>
            <button
              onClick={scrollToTop}
              type="button"
              className="px-3.5 py-1.5 rounded-lg bg-[#FFFFFF]/80 border border-[#E2D8EC] hover:border-[#8F1265] text-[#140E1A] font-semibold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#8F1265]" />
              <span>TOP</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
