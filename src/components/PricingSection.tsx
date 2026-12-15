import React, { useState } from 'react';
import { Check, Zap, Sparkles, MessageSquare, Shield, Clock, HelpCircle } from 'lucide-react';
import { PRICING_PLANS, PERSONAL_INFO } from '../data/portfolioData';

export const PricingSection: React.FC = () => {
  const [billingCurrency, setBillingCurrency] = useState<'AED' | 'USD'>('AED');

  const getPriceDisplay = (aedPrice: number) => {
    if (billingCurrency === 'USD') {
      const usdApprox = Math.round(aedPrice / 3.67);
      return { price: `$${usdApprox.toLocaleString()}`, currencyText: 'USD (Approx)' };
    }
    return { price: `${aedPrice.toLocaleString()} AED`, currencyText: 'United Arab Emirates Dirham' };
  };

  return (
    <section id="pricing" className="relative py-24 border-b border-[#E2D8EC]/80 overflow-hidden">
      {/* Background Cyber Ambient */}
      <div className="absolute inset-0 bg-grid-blue-pattern opacity-30 pointer-events-none" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[650px] h-[300px] bg-[#8F1265]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs uppercase tracking-widest font-semibold text-[#8F1265] mb-2 font-mono">
            // Transparent Engineering Rates
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#140E1A] tracking-tight mb-4">
            Pricing Plans &amp; <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8F1265] to-[#8F1265]">
              Fixed Milestone Scope
            </span>
          </h2>
          <p className="text-[#4D3F59] text-base sm:text-lg leading-relaxed mb-8">
            Tailored engineering packages designed for turnkey deployments, corporate infrastructure overhauls, and enterprise full-stack development.
          </p>

          {/* Currency Switcher */}
          <div className="inline-flex items-center p-1 rounded-xl border border-[#E2D8EC] bg-[#FFFFFF]/80 backdrop-blur-md">
            <button
              onClick={() => setBillingCurrency('AED')}
              className={`px-4 py-2 rounded-lg text-xs font-mono uppercase font-semibold tracking-wider transition-all cursor-pointer ${
                billingCurrency === 'AED'
                  ? 'bg-[#8F1265] text-white shadow-[0_0_15px_rgba(143,18,101,0.35)]'
                  : 'text-[#4D3F59] hover:text-[#140E1A]'
              }`}
            >
              AED (Dirhams)
            </button>
            <button
              onClick={() => setBillingCurrency('USD')}
              className={`px-4 py-2 rounded-lg text-xs font-mono uppercase font-semibold tracking-wider transition-all cursor-pointer ${
                billingCurrency === 'USD'
                  ? 'bg-[#8F1265] text-white shadow-[0_0_15px_rgba(143,18,101,0.35)]'
                  : 'text-[#4D3F59] hover:text-[#140E1A]'
              }`}
            >
              USD (Equivalent)
            </button>
          </div>
        </div>

        {/* 3 Tier Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const { price, currencyText } = getPriceDisplay(plan.price);
            const isPopular = plan.popular;

            const planWhatsappUrl = `https://wa.me/971521246594?text=${encodeURIComponent(
              `Hi Shariful, I am interested in hiring your services for the "${plan.name}" (${plan.price} AED). Let's discuss scope and start timeline.`
            )}`;

            return (
              <div
                key={plan.id}
                id={`pricing-card-${plan.id}`}
                className={`relative flex flex-col justify-between p-6 sm:p-8 rounded-2xl transition-all ${
                  isPopular
                    ? 'border-2 border-[#8F1265] bg-[#FCEAF6]/20 shadow-[0_0_40px_rgba(143,18,101,0.2)] backdrop-blur-md'
                    : 'border border-[#E2D8EC]/80 bg-[#FFFFFF]/60 hover:border-[#8F1265]/50 hover:bg-[#FFFFFF]/90 backdrop-blur-md'
                }`}
              >
                {/* Popular Highlight Badge */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-6 sm:left-7 px-3.5 py-1 rounded-full bg-[#8F1265] text-white font-mono text-[11px] sm:text-xs uppercase tracking-wider font-semibold flex items-center gap-1.5 shadow-[0_0_15px_rgba(143,18,101,0.4)]">
                    <Sparkles className="w-3.5 h-3.5" />
                    RECOMMENDED PLAN
                  </div>
                )}

                <div>
                  {/* Plan Name & Tagline */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-1.5">
                      <h3 className="font-display font-bold text-xl sm:text-2xl text-[#140E1A]">
                        {plan.name}
                      </h3>
                      <span className="text-[#8F1265] font-mono font-semibold text-xs sm:text-sm">
                        {plan.price} AED
                      </span>
                    </div>
                    <p className="text-[#4D3F59] text-xs sm:text-sm min-h-[40px]">
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="pb-6 mb-6 border-b border-[#E2D8EC]/80">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#140E1A] tracking-tight">
                        {price}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-[#4D3F59] uppercase tracking-wider block mt-1.5">
                      {currencyText} &bull; Milestone Scope
                    </span>
                  </div>

                  {/* Delivery & SLA */}
                  <div className="grid grid-cols-2 gap-2 mb-6 p-3 rounded-xl bg-[#FAF8FC]/60 border border-[#E2D8EC] text-xs font-mono">
                    <div className="flex items-center gap-1.5 text-[#4D3F59]">
                      <Clock className="w-3.5 h-3.5 text-[#8F1265]" />
                      <span>{plan.deliveryTime}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[#4D3F59] justify-end">
                      <Shield className="w-3.5 h-3.5 text-[#8F1265]" />
                      <span>Verified SLA</span>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="space-y-3 mb-8">
                    <div className="text-xs font-mono text-[#8F1265] uppercase tracking-wider font-semibold">
                      Included Scope:
                    </div>
                    {plan.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#4D3F59]">
                        <Check className="w-4 h-4 text-[#8F1265] shrink-0 mt-0.5" />
                        <span className="leading-snug">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA */}
                <div>
                  <div className="text-xs text-[#4D3F59] font-mono uppercase mb-4 text-center">
                    Target: <span className="text-[#140E1A] font-semibold">{plan.idealFor}</span>
                  </div>

                  <a
                    href={planWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3.5 px-6 font-semibold text-xs tracking-wider uppercase rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      isPopular
                        ? 'bg-[#8F1265] hover:bg-[#6E0A4C] text-white shadow-[0_0_25px_rgba(143,18,101,0.35)] hover:shadow-[0_0_35px_rgba(143,18,101,0.5)]'
                        : 'border border-[#C8B8DA] hover:border-[#8F1265]/80 bg-[#F2ECF8]/40 hover:bg-[#F2ECF8]/80 text-[#140E1A]'
                    }`}
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Select {plan.name}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Scope Note */}
        <div className="mt-12 p-6 rounded-2xl border border-[#E2D8EC]/80 bg-[#FFFFFF]/60 backdrop-blur-md text-center max-w-3xl mx-auto">
          <p className="text-sm text-[#4D3F59] mb-3">
            Need a custom enterprise architecture, ongoing monthly IT retainer in Dubai, or multi-site data center setup?
          </p>
          <a
            href={PERSONAL_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#8F1265] hover:text-[#6E0A4C] uppercase tracking-wider transition-colors"
          >
            <span>Request a Custom Quote via WhatsApp</span>
            <span className="text-[#4D3F59] font-normal">({PERSONAL_INFO.whatsappNumber})</span>
          </a>
        </div>
      </div>
    </section>
  );
};
