import React, { useState, useEffect } from 'react';
import { 
  ArrowUp, 
  Linkedin, 
  Instagram, 
  Facebook, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  Activity 
} from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';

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
      case 'Facebook':
      default:
        return <Facebook className="w-4 h-4" />;
    }
  };

  return (
    <footer className="relative bg-[#070A12] border-t border-slate-800/80 pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800/80">
          {/* Brand & Bio */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/30 text-white font-display font-bold text-xl shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                R<span className="text-blue-500">.</span>
              </div>
              <div>
                <span className="font-display font-bold text-base text-white block">
                  Shariful Islam Rayhan
                </span>
                <span className="font-mono text-xs text-[#94A3B8]">
                  Operations Lead &bull; ICT International LLC
                </span>
              </div>
            </div>

            <p className="text-[#94A3B8] text-sm leading-relaxed max-w-sm">
              Architecting mission-critical IT infrastructure, Cisco &amp; MikroTik enterprise networks, and modern full-stack web applications based in Dubai, UAE.
            </p>

            {/* Dubai Live Time & Telemetry */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 text-xs font-mono text-slate-300">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                <span>DUBAI (GST): <strong className="text-white font-semibold">{dubaiTime || 'Loading...'}</strong></span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 text-xs font-mono text-slate-300">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                <span>SYSTEM STATUS: <span className="text-blue-400 font-semibold">100% OPERATIONAL</span></span>
              </div>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="md:col-span-3 space-y-3">
            <div className="font-mono text-xs text-blue-400 uppercase tracking-wider font-semibold">
              // Quick Navigation
            </div>
            <ul className="space-y-2.5 text-xs font-mono text-[#94A3B8]">
              <li>
                <a href="#about" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <span className="text-blue-500">&gt;</span> About &amp; Capabilities
                </a>
              </li>
              <li>
                <a href="#credentials" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <span className="text-blue-500">&gt;</span> Certifications &amp; Accreditations
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <span className="text-blue-500">&gt;</span> Portfolio (11 Deployments)
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <span className="text-blue-500">&gt;</span> Pricing Plans (AED 2k / 5k / 10k)
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <span className="text-blue-500">&gt;</span> Verified Client Reviews
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-blue-400 transition-colors flex items-center gap-1.5">
                  <span className="text-blue-500">&gt;</span> Contact &amp; WhatsApp Direct
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Direct & Social */}
          <div className="md:col-span-4 space-y-4">
            <div className="font-mono text-xs text-blue-400 uppercase tracking-wider font-semibold">
              // Direct Channels
            </div>

            <div className="space-y-2.5 text-xs text-slate-300 font-mono">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:text-white transition-colors">
                  {PERSONAL_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href={PERSONAL_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  {PERSONAL_INFO.whatsappNumber} (WhatsApp)
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[#94A3B8]">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
                <span>Dubai, United Arab Emirates</span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-2">
              <div className="font-mono text-xs text-[#94A3B8] tracking-wider mb-2.5">
                Verified Social Profiles
              </div>
              <div className="flex items-center gap-2">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800 text-[#94A3B8] hover:text-white hover:border-blue-500/50 hover:bg-slate-800 transition-all"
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
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#94A3B8]">
          <div>
            &copy; {new Date().getFullYear()} SHARIFUL ISLAM RAYHAN &bull; ICT INTERNATIONAL LLC. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[#94A3B8] text-xs">PROFESSIONAL IT &amp; ENGINEERING SUITE</span>
            <button
              onClick={scrollToTop}
              type="button"
              className="px-3.5 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-blue-500 text-white font-semibold transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-3.5 h-3.5 text-blue-400" />
              <span>TOP</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
