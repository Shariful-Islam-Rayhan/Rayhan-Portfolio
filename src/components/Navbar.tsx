import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, FileText, ChevronRight, Activity } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  onOpenCv: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCv }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['hero', 'about', 'credentials', 'projects', 'pricing', 'testimonials', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Credentials', href: '#credentials', id: 'credentials' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Pricing', href: '#pricing', id: 'pricing' },
    { name: 'Reviews', href: '#testimonials', id: 'testimonials' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 no-print ${
        scrolled
          ? 'bg-[#0B0F19]/95 backdrop-blur-xl border-b border-slate-800/80 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
          : 'bg-[#0B0F19]/80 backdrop-blur-md py-4 border-b border-slate-800/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo & Professional Typography */}
          <a
            href="#hero"
            id="brand-logo-link"
            className="group flex items-center gap-2.5 focus:outline-none min-w-0"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 font-bold text-xs shrink-0 shadow-[0_0_12px_rgba(59,130,246,0.2)] group-hover:border-blue-400 transition-colors font-mono">
              SR
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-sm sm:text-base font-bold tracking-tight text-white font-display whitespace-nowrap group-hover:text-blue-400 transition-colors">
                Shariful Islam <span className="text-blue-400">Rayhan</span>
              </span>
              <span className="text-[10px] font-mono text-[#94A3B8] hidden sm:inline-block tracking-wider uppercase -mt-0.5">
                Senior IT Leadership
              </span>
            </div>
            <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-blue-500/30 bg-blue-950/40 text-[10px] font-mono tracking-wider text-blue-400 uppercase font-semibold ml-1">
              <Activity className="w-2.5 h-2.5 animate-pulse text-blue-400" />
              <span>DUBAI // ICT</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7 text-xs tracking-wider uppercase font-semibold">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  href={link.href}
                  className={`transition-colors py-1 ${
                    isActive
                      ? 'text-blue-400 border-b-2 border-blue-500 font-bold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              id="navbar-cv-btn"
              onClick={onOpenCv}
              type="button"
              className="px-4 py-2 rounded-lg border border-slate-700 bg-slate-800/50 text-slate-200 font-semibold uppercase tracking-wider text-xs hover:border-blue-500 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-blue-400" />
              <span>CV</span>
            </button>

            <a
              id="navbar-contact-btn"
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold uppercase tracking-wider text-xs transition-all flex items-center gap-1.5 shadow-[0_0_20px_rgba(59,130,246,0.35)] cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Contact</span>
              <ChevronRight className="w-3 h-3" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="navbar-mobile-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-slate-800 bg-slate-900 text-slate-300 hover:text-white hover:border-blue-500 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-blue-400" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0F172A] border-b border-slate-800 px-4 pt-4 pb-6 space-y-4 mt-2 animate-in fade-in duration-200">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg text-xs uppercase tracking-wider font-semibold border border-slate-800 bg-slate-900/60 text-slate-300 hover:text-blue-400 hover:border-blue-500 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCv();
              }}
              className="w-full py-3 rounded-lg border border-slate-700 bg-slate-800/80 text-white font-semibold uppercase tracking-wider text-xs hover:border-blue-500 flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4 text-blue-400" />
              Download &amp; View CV
            </button>
            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.35)]"
            >
              <MessageSquare className="w-4 h-4" />
              Connect on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
