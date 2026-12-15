import React, { useEffect, useState } from 'react';
import { 
  X, 
  Printer, 
  Copy, 
  Check, 
  Download, 
  Building2, 
  GraduationCap, 
  Award, 
  Languages, 
  Briefcase, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  FileText 
} from 'lucide-react';
import { PERSONAL_INFO, CERTIFICATIONS, PROJECTS, SKILL_PILLARS } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const cvText = `
SHARIFUL ISLAM RAYHAN
Senior IT Professional | Full-Stack Developer | Network Engineer
Location: Dubai, United Arab Emirates
Phone / WhatsApp: ${PERSONAL_INFO.whatsappNumber}
Email: ${PERSONAL_INFO.email}
LinkedIn: https://www.linkedin.com/in/shariful-is-rayhan

PROFESSIONAL SUMMARY:
${PERSONAL_INFO.shortBio}
${PERSONAL_INFO.extendedBio}

EXPERIENCE:
1. Senior IT Leadership & Operations — ICT International LLC, Dubai, UAE
   • Leading enterprise IT operations, multi-vendor network architecture, and digital systems.
   • Maintaining 99.98% network infrastructure uptime across corporate facilities.
   • Orchestrating Cisco routing/switching, MikroTik RouterOS firewalls, and Windows Server Active Directory.

2. Full-Stack Web & Systems Architect — Independent & Client Engagements
   • Engineered e-commerce, AI innovation, and corporate portals across UAE, Europe, and Asia.
   • Delivered platforms including Vokre (Portugal), Kirad (Pakistan), Nextpath.ae, Nexttech.ae, and Zilk.ai aesthetic frameworks.

CERTIFICATIONS:
${CERTIFICATIONS.map(c => `• ${c.title} (${c.issuer} - ${c.code})`).join('\n')}

EDUCATION:
• ${PERSONAL_INFO.education.degree}
  Specialization: Network Systems & Software Engineering

LANGUAGES:
${PERSONAL_INFO.languages.map(l => `• ${l.name}: ${l.level}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(cvText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto bg-[#FAF8FC]/80 backdrop-blur-md">
      {/* Modal Card */}
      <div 
        className="relative w-full max-w-4xl bg-[#FAF8FC] border border-[#E2D8EC] rounded-2xl shadow-[0_0_50px_rgba(143,18,101,0.2)] max-h-[92vh] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar (Hidden on print) */}
        <div className="no-print flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-[#E2D8EC]/80 bg-[#FFFFFF]/60 backdrop-blur-md gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl border border-[#8F1265]/30 bg-[#FCEAF6]/40 text-[#8F1265] flex items-center justify-center shadow-[0_0_10px_rgba(143,18,101,0.2)] shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0 truncate">
              <span className="font-display font-bold text-xs sm:text-sm text-[#140E1A] block truncate">
                Shariful Islam Rayhan &mdash; CV
              </span>
              <span className="font-mono text-[10px] sm:text-xs text-[#4D3F59] hidden sm:block">
                Official Engineering Dossier
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={handleCopyText}
              type="button"
              className="px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#F2ECF8]/60 border border-[#C8B8DA] text-[11px] sm:text-xs font-mono uppercase text-[#4D3F59] hover:text-[#140E1A] hover:border-[#8F1265] transition-all flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#8F1265]" /> : <Copy className="w-3.5 h-3.5 text-[#4D3F59]" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={handlePrint}
              type="button"
              className="px-3 sm:px-4 py-1.5 rounded-lg bg-[#8F1265] hover:bg-[#6E0A4C] text-white font-semibold text-[11px] sm:text-xs tracking-wider transition-all flex items-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(143,18,101,0.3)]"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              type="button"
              className="p-1.5 rounded-lg bg-[#F2ECF8]/60 border border-[#C8B8DA] hover:border-[#8F1265] text-[#4D3F59] hover:text-[#140E1A] transition-all cursor-pointer"
              aria-label="Close CV Modal"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Printable CV Document Content */}
        <div className="cv-printable-area overflow-y-auto p-6 sm:p-10 text-[#140E1A] font-sans space-y-8 bg-[#FAF8FC]">
          {/* Header */}
          <div className="border-b border-[#E2D8EC]/80 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#140E1A] tracking-tight">
                  Shariful Islam Rayhan
                </h1>
                <p className="text-[#8F1265] font-mono font-semibold text-xs sm:text-sm uppercase tracking-wider mt-1">
                  Senior IT Professional &bull; Full-Stack Developer &bull; Network Engineer
                </p>
                <div className="text-xs text-[#4D3F59] font-mono mt-1">
                  Operations Lead &bull; ICT International LLC &bull; Dubai, UAE
                </div>
              </div>

              <div className="text-xs font-mono space-y-1 text-[#4D3F59] sm:text-right">
                <div className="flex items-center sm:justify-end gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#8F1265]" />
                  <span>{PERSONAL_INFO.email}</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#8F1265]" />
                  <span>{PERSONAL_INFO.whatsappNumber}</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#8F1265]" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#8F1265] font-semibold mb-2 flex items-center gap-2">
              <span>// 01 Professional Summary</span>
              <span className="flex-1 h-px bg-[#F2ECF8]/80" />
            </h2>
            <p className="text-sm text-[#4D3F59] leading-relaxed">
              {PERSONAL_INFO.extendedBio}
            </p>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#8F1265] font-semibold mb-4 flex items-center gap-2">
              <span>// 02 Leadership &amp; Work Experience</span>
              <span className="flex-1 h-px bg-[#F2ECF8]/80" />
            </h2>

            <div className="space-y-4">
              <div className="p-5 rounded-xl bg-[#FFFFFF]/60 border border-[#E2D8EC]/80">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                  <div className="font-display font-bold text-base text-[#140E1A]">
                    Senior IT Professional &amp; Operations Lead
                  </div>
                  <span className="font-mono text-xs uppercase text-[#8F1265] font-semibold">Present &bull; Dubai, UAE</span>
                </div>
                <div className="text-xs text-[#4D3F59] font-mono mb-3">
                  ICT International LLC
                </div>
                <ul className="text-xs sm:text-sm text-[#4D3F59] space-y-2 list-disc pl-4">
                  <li>Oversee enterprise-wide IT infrastructure, network uptime (99.98% SLA), and secure access systems.</li>
                  <li>Architect multi-vendor routing, VLAN segmentation, and perimeter firewalls using Cisco and MikroTik.</li>
                  <li>Manage Active Directory Domain Services, Windows Server clustering, and automated disaster recovery.</li>
                  <li>Direct full-stack web and internal portal development pipelines for enterprise operations.</li>
                </ul>
              </div>

              <div className="p-5 rounded-xl bg-[#FFFFFF]/60 border border-[#E2D8EC]/80">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                  <div className="font-display font-bold text-base text-[#140E1A]">
                    Full-Stack Web Architect &amp; Systems Engineer
                  </div>
                  <span className="font-mono text-xs uppercase text-[#8F1265] font-semibold">UAE &amp; International Projects</span>
                </div>
                <div className="text-xs text-[#4D3F59] font-mono mb-3">
                  Enterprise Portals, E-Commerce &amp; AI Frameworks
                </div>
                <ul className="text-xs sm:text-sm text-[#4D3F59] space-y-2 list-disc pl-4">
                  <li>Engineered 11+ production portals including e-commerce platforms (Vokre, Kirad, Wasti) and corporate hubs (Nextpath, Nexttech, Nextgenfe).</li>
                  <li>Developed high-conversion UI/UX workflows, modern state management, and optimized REST APIs.</li>
                  <li>Integrated secure payment gateways, international logistics, and automated order fulfillment.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Certifications & Qualifications */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider text-[#8F1265] font-semibold mb-3 flex items-center gap-2">
              <span>// 03 Professional Certifications</span>
              <span className="flex-1 h-px bg-[#F2ECF8]/80" />
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.id} className="p-3.5 rounded-xl bg-[#FFFFFF]/60 border border-[#E2D8EC]/80">
                  <div className="font-bold text-xs text-[#140E1A] mb-0.5">{cert.title}</div>
                  <div className="text-xs text-[#4D3F59] font-mono">Issuer: {cert.issuer}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Languages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <h2 className="text-xs font-mono uppercase tracking-wider text-[#8F1265] font-semibold mb-2 flex items-center gap-2">
                <span>// 04 Education</span>
                <span className="flex-1 h-px bg-[#F2ECF8]/80" />
              </h2>
              <div className="p-4 rounded-xl bg-[#FFFFFF]/60 border border-[#E2D8EC]/80">
                <div className="font-bold text-sm text-[#140E1A]">
                  {PERSONAL_INFO.education.degree}
                </div>
                <div className="text-xs text-[#4D3F59] mt-1">
                  Focus: {PERSONAL_INFO.education.focus}
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xs font-mono uppercase tracking-wider text-[#8F1265] font-semibold mb-2 flex items-center gap-2">
                <span>// 05 Languages</span>
                <span className="flex-1 h-px bg-[#F2ECF8]/80" />
              </h2>
              <div className="p-4 rounded-xl bg-[#FFFFFF]/60 border border-[#E2D8EC]/80 space-y-2">
                {PERSONAL_INFO.languages.map((l, idx) => (
                  <div key={idx} className="flex justify-between text-xs">
                    <span className="font-medium text-[#140E1A]">{l.name}</span>
                    <span className="text-[#4D3F59] font-mono text-[11px] uppercase">{l.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
