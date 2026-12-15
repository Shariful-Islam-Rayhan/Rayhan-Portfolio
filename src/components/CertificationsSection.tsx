import React, { useState } from 'react';
import { 
  Award, 
  ShieldCheck, 
  Network, 
  Router, 
  Server, 
  Code2, 
  Cloud, 
  Shield, 
  Sparkles, 
  Key, 
  FileText, 
  CheckCircle,
  Calendar,
  Layers
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';

export const CertificationsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'Cloud & Systems', 'Network & Security', 'Enterprise Operations'];

  const getIcon = (name: string) => {
    switch (name) {
      case 'Cloud':
        return <Cloud className="w-5 h-5 text-[#8F1265]" />;
      case 'Shield':
        return <Shield className="w-5 h-5 text-[#8F1265]" />;
      case 'Network':
        return <Network className="w-5 h-5 text-[#8F1265]" />;
      case 'Router':
        return <Router className="w-5 h-5 text-[#8F1265]" />;
      case 'Server':
        return <Server className="w-5 h-5 text-[#8F1265]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#8F1265]" />;
      case 'Key':
        return <Key className="w-5 h-5 text-[#8F1265]" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-[#8F1265]" />;
      case 'CheckCircle':
        return <CheckCircle className="w-5 h-5 text-[#8F1265]" />;
      case 'Code2':
      default:
        return <Code2 className="w-5 h-5 text-[#8F1265]" />;
    }
  };

  const filteredCerts = CERTIFICATIONS.filter(cert => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'Cloud & Systems') {
      return ['Cloud Architecture', 'Virtualization & Cloud', 'IT Infrastructure', 'Software Engineering'].includes(cert.category);
    }
    if (selectedCategory === 'Network & Security') {
      return ['Network Engineering', 'Cybersecurity', 'Security & Access'].includes(cert.category);
    }
    if (selectedCategory === 'Enterprise Operations') {
      return ['IT Operations', 'AI & Innovation'].includes(cert.category);
    }
    return true;
  });

  return (
    <section id="credentials" className="relative py-24 border-b border-[#E2D8EC]/80 overflow-hidden">
      {/* Background Accent */}
      <div className="absolute inset-0 bg-grid-blue-pattern opacity-30 pointer-events-none" />
      <div className="absolute -top-12 right-1/4 w-96 h-96 bg-[#8F1265]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div className="text-xs uppercase tracking-widest font-semibold text-[#8F1265] mb-2 font-mono">
              // Professional Accreditations
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#140E1A] tracking-tight">
              Certifications &amp; <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8F1265] to-[#8F1265]">
                Industry Accreditations
              </span>
            </h2>
          </div>
          <p className="max-w-md text-[#4D3F59] text-sm sm:text-base leading-relaxed">
            Verified enterprise certifications across Google Cloud architecture, VMware virtualization, Microsoft systems, Cisco routing &amp; cybersecurity, and operational compliance.
          </p>
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-8 sm:mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`filter-cert-${cat.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#8F1265] text-white shadow-[0_0_15px_rgba(143,18,101,0.3)] font-bold'
                  : 'bg-[#FFFFFF]/80 border border-[#E2D8EC] text-[#4D3F59] hover:text-[#140E1A] hover:border-[#C8B8DA]'
              }`}
            >
              {cat === 'all' ? `All Certifications (${CERTIFICATIONS.length})` : cat}
            </button>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredCerts.map((cert) => (
            <div
              key={cert.id}
              className="group p-5 sm:p-7 bg-[#FFFFFF]/60 border border-[#E2D8EC]/80 hover:border-[#8F1265]/50 rounded-2xl backdrop-blur-md hover:bg-[#FFFFFF]/90 transition-all flex flex-col justify-between"
            >
              {/* Top Bar */}
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl border border-[#8F1265]/30 bg-[#FCEAF6]/40 flex items-center justify-center text-[#8F1265] shadow-[0_0_15px_rgba(143,18,101,0.15)] shrink-0">
                      {getIcon(cert.iconName)}
                    </div>
                    <div>
                      <span className="font-mono text-[11px] text-[#8F1265] tracking-wider uppercase font-semibold block">
                        {cert.category}
                      </span>
                      <div className="text-xs text-[#4D3F59] font-mono">
                        {cert.issuer}
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-[#8F1265]/30 bg-[#FCEAF6]/50 text-[10px] font-mono text-[#8F1265] uppercase font-semibold shrink-0">
                    <ShieldCheck className="w-3 h-3 text-[#8F1265]" />
                    Verified
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-lg text-[#140E1A] mb-2 group-hover:text-[#6E0A4C] transition-colors leading-snug">
                  {cert.title}
                </h3>

                {/* Date & Validity if provided */}
                {(cert.date || cert.validity) && (
                  <div className="flex items-center gap-2 mb-3 text-xs font-mono text-[#6E0A4C]/80 bg-[#FCEAF6]/30 border border-[#8F1265]/40 rounded-lg px-2.5 py-1">
                    <Calendar className="w-3 h-3 text-[#8F1265] shrink-0" />
                    <span>
                      {cert.date}
                      {cert.validity && <span className="text-[#4D3F59]"> &bull; {cert.validity}</span>}
                    </span>
                  </div>
                )}

                {/* Description */}
                <p className="text-[#4D3F59] text-xs sm:text-sm leading-relaxed mb-5">
                  {cert.description}
                </p>
              </div>

              {/* Bottom Skills & Tech Code */}
              <div className="pt-3.5 border-t border-[#E2D8EC]/80 mt-auto">
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {cert.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2 py-0.5 text-[11px] font-mono rounded bg-[#FAF8FC]/80 border border-[#E2D8EC] text-[#4D3F59]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="text-right">
                  <span className="font-mono text-[10px] text-[#6E5E7A]">
                    ID: {cert.code}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
