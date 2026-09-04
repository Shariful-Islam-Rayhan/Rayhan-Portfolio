import React from 'react';
import { 
  GraduationCap, 
  Languages, 
  Layers, 
  Cpu, 
  GitBranch, 
  CheckCircle2, 
  Building2, 
  MapPin, 
  Server,
  Terminal,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';
import { PERSONAL_INFO, SKILL_PILLARS } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 border-b border-slate-800/80 overflow-hidden">
      {/* Background Accent Grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="text-xs uppercase tracking-widest font-semibold text-blue-400 mb-2 font-mono">
            // Core Profile &amp; Capabilities
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight mb-4">
            Hardware Precision <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              &amp; Full-Stack Code
            </span>
          </h2>
          <p className="text-[#94A3B8] text-base sm:text-lg leading-relaxed">
            Senior IT professional operating at the intersection of high-availability network engineering, enterprise server ecosystems, and scalable modern web applications.
          </p>
        </div>

        {/* 2-Column Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12 items-stretch">
          {/* Executive Overview Card */}
          <div className="lg:col-span-7 p-7 sm:p-9 bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/50 rounded-2xl backdrop-blur-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-4 mb-6 pb-5 border-b border-slate-800/80">
                <div className="w-12 h-12 rounded-xl border border-blue-500/30 bg-blue-950/40 flex items-center justify-center text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl text-white">
                    Senior IT Leadership &amp; Operations
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-[#94A3B8] font-mono mt-1">
                    <span className="text-blue-400 font-semibold">ICT International LLC</span>
                    <span>&bull;</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-blue-400" /> Dubai, UAE
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                {PERSONAL_INFO.extendedBio}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span><strong className="text-white font-semibold">Multi-Vendor:</strong> Cisco IOS, MikroTik RouterOS, VLANs, BGP/OSPF.</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span><strong className="text-white font-semibold">Directory:</strong> Windows Server AD DS, Group Policies, DNS/DHCP.</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span><strong className="text-white font-semibold">Full-Stack:</strong> React, TypeScript, Node.js APIs, E-Commerce platforms.</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <span><strong className="text-white font-semibold">Security:</strong> Stateful inspection firewalls, site-to-site IPsec VPNs.</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-[#94A3B8]">
              <span className="flex items-center gap-1.5 text-blue-400 font-semibold">
                <ShieldCheck className="w-4 h-4" /> ISO &amp; Enterprise IT Standards
              </span>
              <span className="px-2 py-0.5 rounded bg-blue-950/50 border border-blue-800/50 text-blue-400 uppercase text-[10px] font-bold">
                DEPLOYMENT READY
              </span>
            </div>
          </div>

          {/* Education & Languages Side Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Education Card */}
            <div className="p-7 bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/50 rounded-2xl backdrop-blur-md transition-all">
              <div className="flex items-center gap-3.5 mb-5">
                <div className="p-2.5 rounded-xl border border-blue-500/30 bg-blue-950/40 text-blue-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-xs text-blue-400 tracking-wider uppercase font-semibold">
                    Academic Degree
                  </span>
                  <h4 className="font-display font-bold text-lg text-white">
                    Education
                  </h4>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
                <div className="font-bold text-sm text-white mb-1">
                  {PERSONAL_INFO.education.degree}
                </div>
                <div className="text-xs text-[#94A3B8] mb-3">
                  Computer Science &amp; Information Technology
                </div>
                <div className="flex flex-wrap gap-2 text-[11px] font-mono">
                  <span className="px-2.5 py-1 rounded-md bg-blue-950/60 border border-blue-800/50 text-blue-400 font-semibold">
                    {PERSONAL_INFO.education.status}
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
                    Network &amp; Systems Specialization
                  </span>
                </div>
              </div>
            </div>

            {/* Languages Card */}
            <div className="p-7 bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/50 rounded-2xl backdrop-blur-md transition-all">
              <div className="flex items-center gap-3.5 mb-5">
                <div className="p-2.5 rounded-xl border border-blue-500/30 bg-blue-950/40 text-blue-400">
                  <Languages className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-xs text-blue-400 tracking-wider uppercase font-semibold">
                    Global Fluency
                  </span>
                  <h4 className="font-display font-bold text-lg text-white">
                    Languages
                  </h4>
                </div>
              </div>

              <div className="space-y-2.5">
                {PERSONAL_INFO.languages.map((lang, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between hover:border-slate-700 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-lg border border-slate-700 font-mono text-xs font-bold text-white flex items-center justify-center bg-slate-900">
                        {lang.code}
                      </span>
                      <div>
                        <div className="text-xs font-semibold text-white">{lang.name}</div>
                        <div className="text-[11px] text-[#94A3B8]">{lang.level}</div>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] uppercase px-2.5 py-0.5 rounded-full bg-blue-950/60 border border-blue-800/40 text-blue-400 font-semibold">
                      {lang.badge}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3 Core Competency Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SKILL_PILLARS.map((pillar, idx) => {
            const IconComponent =
              idx === 0 ? Layers : idx === 1 ? GitBranch : Cpu;
            return (
              <div
                key={idx}
                className="group p-7 sm:p-8 bg-slate-900/60 border border-slate-800/80 hover:border-blue-500/50 rounded-2xl backdrop-blur-md hover:bg-slate-900/90 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl border border-blue-500/30 bg-blue-950/40 text-blue-400 flex items-center justify-center mb-5 transition-transform group-hover:scale-105 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:text-blue-300 transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-[#94A3B8] text-sm leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <div>
                  <div className="font-mono text-xs text-blue-400 uppercase tracking-wider font-semibold mb-2.5">
                    Key Stack &amp; Protocols
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {pillar.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 text-xs font-mono rounded-lg bg-slate-950/80 border border-slate-800 text-slate-300 group-hover:border-slate-700 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
