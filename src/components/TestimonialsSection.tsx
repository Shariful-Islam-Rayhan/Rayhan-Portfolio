import React from 'react';
import { Star, MessageCircle, Quote, ShieldCheck, CheckCircle2, UserCheck } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="relative py-24 border-b border-[#372547]/80 overflow-hidden">
      {/* Subtle Background Elements */}
      <div className="absolute inset-0 bg-grid-blue-pattern opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-[#8F1265]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="text-xs uppercase tracking-widest font-semibold text-[#FF4DB8] mb-2 font-mono">
              // Client Endorsements
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight">
              Client Reviews &amp; <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF4DB8] to-[#FF7ACA]">
                Enterprise Feedback
              </span>
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center text-[#FF4DB8]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#FF4DB8] text-[#FF4DB8]" />
              ))}
            </div>
            <span className="font-mono text-xs text-[#CBBBD9] tracking-wider">
              5.0 / 5.0 RATING &bull; 35+ Deployments
            </span>
          </div>
        </div>

        {/* Testimonials Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={t.id}
              className={`group relative p-7 sm:p-8 rounded-2xl bg-[#191022]/60 border border-[#372547]/80 hover:border-[#FF4DB8]/50 hover:bg-[#191022]/90 backdrop-blur-md transition-all flex flex-col justify-between ${
                idx === 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                {/* Rating & Verified Project Tag */}
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#FF4DB8] text-[#FF4DB8]" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#FF4DB8] uppercase font-semibold tracking-wider border border-[#FF4DB8]/30 bg-[#3D1030]/40 rounded-full px-3 py-1">
                    <ShieldCheck className="w-3 h-3 text-[#FF4DB8]" />
                    {t.verifiedProject}
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-[#CBBBD9] text-sm sm:text-base leading-relaxed mb-6 font-normal">
                  &ldquo;{t.review}&rdquo;
                </p>
              </div>

              {/* Client Profile Footer */}
              <div className="pt-5 border-t border-[#372547]/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#3D1030]/50 border border-[#FF4DB8]/40 flex items-center justify-center font-display font-bold text-xs text-[#FF4DB8] shadow-[0_0_10px_rgba(59,130,246,0.15)]">
                    {t.clientName.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-white group-hover:text-[#FF4DB8] transition-colors">
                      {t.clientName}
                    </div>
                    <div className="text-xs text-[#CBBBD9] font-mono">
                      {t.clientRole} &bull; <span className="text-[#FF4DB8]">{t.company}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right hidden sm:block font-mono text-xs text-[#CBBBD9]">
                  <div>{t.location}</div>
                  <div className="text-[#FF4DB8] font-semibold">{t.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
