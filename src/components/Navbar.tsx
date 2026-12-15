import React, { useState, useEffect } from 'react';
import { Menu, X, MessageSquare, FileText, ChevronRight, Activity, Sun, Moon } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onOpenCv: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCv, theme, onToggleTheme }) => {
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

    window.addEventListener('scroll', handleScroll, { passive: true });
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
          ? 'bg-[#FAF8FC]/95 backdrop-blur-xl border-b border-[#E2D8EC] py-3 shadow-[0_8px_28px_rgba(20,14,26,0.06)]'
          : 'bg-[#FAF8FC]/85 backdrop-blur-md py-4 border-b border-[#E2D8EC]/60'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo & Wordmark */}
          <a
            href="#hero"
            id="brand-logo-link"
            className="group flex items-center gap-3 focus:outline-none min-w-0"
          >
            <BrandLogo className="w-9 h-9 transition-transform duration-200 group-hover:scale-105" />
            <div className="flex flex-col min-w-0">
              <span className="text-sm sm:text-base font-bold tracking-tight text-[#140E1A] font-display whitespace-nowrap group-hover:text-[#8F1265] transition-colors">
                Shariful Islam <span className="text-[#8F1265]">Rayhan</span>
              </span>
              <span className="text-[10px] font-mono text-[#6E5E7A] hidden sm:inline-block tracking-wider uppercase -mt-0.5">
                Senior IT Leadership
              </span>
            </div>
            <span className="hidden xl:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-[#8F1265]/25 bg-[#FCEAF6] text-[10px] font-mono tracking-wider text-[#8F1265] uppercase font-semibold ml-1">
              <Activity className="w-2.5 h-2.5 animate-pulse text-[#8F1265]" />
              <span>DUBAI // ICT</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7 text-xs tracking-wider uppercase font-semibold">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  href={link.href}
                  className={`transition-colors py-1 relative ${
                    isActive
                      ? 'text-[#8F1265] font-bold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#8F1265] after:rounded-full'
                      : 'text-[#4D3F59] hover:text-[#140E1A]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Action CTAs + Theme Toggle */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              id="theme-toggle-btn"
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2 rounded-lg border border-[#C8B8DA] bg-[#FFFFFF] hover:border-[#8F1265] hover:bg-[#FCEAF6] text-[#140E1A] transition-all cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#FF4DB8]" />
              ) : (
                <Moon className="w-4 h-4 text-[#8F1265]" />
              )}
            </button>

            <button
              id="navbar-cv-btn"
              onClick={onOpenCv}
              type="button"
              className="px-4 py-2 rounded-lg border border-[#C8B8DA] bg-[#FFFFFF] text-[#140E1A] font-semibold uppercase tracking-wider text-xs hover:border-[#8F1265] hover:bg-[#FCEAF6] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5 text-[#8F1265]" />
              <span>CV</span>
            </button>

            <a
              id="navbar-contact-btn"
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-[#8F1265] hover:bg-[#6E0A4C] text-white font-semibold uppercase tracking-wider text-xs transition-all flex items-center gap-1.5 shadow-[0_6px_18px_rgba(143,18,101,0.28)] cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Contact</span>
              <ChevronRight className="w-3 h-3" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="sm:hidden p-2 rounded-lg border border-[#E2D8EC] bg-[#FFFFFF] text-[#8F1265] focus:outline-none"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            <button
              id="navbar-mobile-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-[#E2D8EC] bg-[#FFFFFF] text-[#4D3F59] hover:text-[#140E1A] hover:border-[#8F1265] focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#8F1265]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-b border-[#E2D8EC] px-4 pt-4 pb-6 space-y-4 mt-2 shadow-lg">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-lg text-xs uppercase tracking-wider font-semibold border border-[#E2D8EC] bg-[#FAF8FC] text-[#4D3F59] hover:text-[#8F1265] hover:border-[#8F1265] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#E2D8EC] flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCv();
              }}
              className="w-full py-3 rounded-lg border border-[#C8B8DA] bg-[#F2ECF8] text-[#140E1A] font-semibold uppercase tracking-wider text-xs hover:border-[#8F1265] flex items-center justify-center gap-2"
            >
              <FileText className="w-4 h-4 text-[#8F1265]" />
              Download &amp; View CV
            </button>
            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-lg bg-[#8F1265] hover:bg-[#6E0A4C] text-white font-semibold uppercase tracking-wider text-xs flex items-center justify-center gap-2 shadow-[0_6px_18px_rgba(143,18,101,0.28)]"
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
