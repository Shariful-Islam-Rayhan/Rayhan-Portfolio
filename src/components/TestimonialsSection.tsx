import React from 'react';
import { Star, MessageCircle, Quote, ShieldCheck, CheckCircle2, UserCheck } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="relative py-24 border-b border-[#E2D8EC]/80 overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 bg-grid-blue-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-[#8F1265]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="text-xs uppercase tracking-widest font-semibold text-[#8F1265] mb-2 font-mono">
              // Client Endorsements
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#140E1A] tracking-tight">
              Client Reviews &amp; <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8F1265] to-[#8F1265]">
                Enterprise Feedback
              </span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center text-[#8F1265]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#8F1265] text-[#8F1265]" />
              ))}
            </div>
            <span className="font-mono text-xs text-[#4D3F59] tracking-wider">
              5.0 / 5.0 RATING &bull; 35+ Deployments
            </span>
          </div>
        </div>

        {/* Testimonials Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={t.id}
              className={`group relative p-7 sm:p-8 rounded-2xl bg-[#FFFFFF]/60 border border-[#E2D8EC]/80 hover:border-[#8F1265]/50 hover:bg-[#FFFFFF]/90 backdrop-blur-md transition-all flex flex-col justify-between ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                {/* Rating & Verified Project Tag */}
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#8F1265] text-[#8F1265]" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#8F1265] uppercase font-semibold tracking-wider border border-[#8F1265]/30 bg-[#FCEAF6]/40 rounded-full px-3 py-1">
                    <ShieldCheck className="w-3 h-3 text-[#8F1265]" />
                    {t.verifiedProject}
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-[#4D3F59] text-sm sm:text-base leading-relaxed mb-6 font-normal">
                  &ldquo;{t.review}&rdquo;
                </p>
              </div>

              {/* Client Profile Footer */}
              <div className="pt-5 border-t border-[#E2D8EC]/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FCEAF6]/50 border border-[#8F1265]/40 flex items-center justify-center font-display font-bold text-xs text-[#8F1265] shadow-[0_0_10px_rgba(143,18,101,0.15)]">
                    {t.clientName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-[#140E1A] group-hover:text-[#8F1265] transition-colors">
                      {t.clientName}
                    </div>
                    <div className="text-xs text-[#4D3F59] font-mono">
                      {t.clientRole} &bull; <span className="text-[#8F1265]">{t.company}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right hidden sm:block font-mono text-xs text-[#4D3F59]">
                  <div>{t.location}</div>
                  <div className="text-[#8F1265] font-semibold">{t.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
