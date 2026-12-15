import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MessageSquare, 
  Copy, 
  Check, 
  Send, 
  Linkedin, 
  Instagram, 
  Facebook, 
  MapPin, 
  Clock, 
  ArrowUpRight,
  ShieldCheck
} from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    serviceInterest: 'Full-Stack Web Development',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.whatsappNumber);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Construct WhatsApp message with user input for instantaneous direct response
    const waText = encodeURIComponent(
      `Hello Shariful,\n\nName: ${formData.name}\nEmail: ${formData.email}\nInterest: ${formData.serviceInterest}\nMessage: ${formData.message}`
    );
    window.open(`https://wa.me/971521246594?text=${waText}`, '_blank');
  };

  const getSocialIcon = (name: string) => {
    switch (name) {
      case 'LinkedIn':
        return <Linkedin className="w-5 h-5" />;
      case 'Instagram':
        return <Instagram className="w-5 h-5" />;
      case 'Facebook':
      default:
        return <Facebook className="w-5 h-5" />;
    }
  };

  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Background Accent */}
      <div className="absolute inset-0 bg-grid-blue-pattern opacity-25 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#8F1265]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="text-xs uppercase tracking-widest font-semibold text-[#8F1265] mb-2 font-mono">
            // Immediate Transmission
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-[#140E1A] tracking-tight mb-4">
            Initiate Contact &amp; <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8F1265] to-[#8F1265]">
              Direct Inquiries
            </span>
          </h2>
          <p className="text-[#4D3F59] text-base sm:text-lg leading-relaxed">
            Leading IT operations at ICT International LLC in Dubai. Ready to discuss enterprise network architecture, infrastructure modernization, or full-stack web builds.
          </p>
        </div>

        {/* 2-Column Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Contact Cards */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#FFFFFF]/60 border border-[#E2D8EC]/80 backdrop-blur-md">
              <h3 className="font-display font-bold text-lg text-[#140E1A] mb-6 flex items-center gap-2.5">
                <span>Official Direct Channels</span>
                <span className="w-2 h-2 rounded-full bg-[#8F1265] animate-pulse" />
              </h3>

              {/* Email Card */}
              <div className="p-4 rounded-xl bg-[#FAF8FC]/60 border border-[#E2D8EC]/80 mb-4 hover:border-[#8F1265]/60 transition-all">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl border border-[#8F1265]/30 bg-[#FCEAF6]/40 text-[#8F1265] flex items-center justify-center shadow-[0_0_10px_rgba(143,18,101,0.2)]">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-xs text-[#4D3F59] uppercase tracking-wider">
                        Official Email
                      </div>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="text-xs sm:text-sm font-semibold text-[#140E1A] hover:text-[#6E0A4C] transition-colors break-all"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    type="button"
                    title="Copy Email"
                    className="p-2 rounded-lg bg-[#F2ECF8]/80 hover:bg-[#E2D8EC] text-[#4D3F59] hover:text-[#140E1A] transition-colors cursor-pointer"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-[#8F1265]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* WhatsApp / Phone Card */}
              <div className="p-4 rounded-xl bg-[#FAF8FC]/60 border border-[#E2D8EC]/80 mb-6 hover:border-[#8F1265]/60 transition-all">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl border border-[#8F1265]/30 bg-[#FCEAF6]/40 text-[#8F1265] flex items-center justify-center shadow-[0_0_10px_rgba(143,18,101,0.2)]">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono text-xs text-[#4D3F59] uppercase tracking-wider">
                        Phone / WhatsApp
                      </div>
                      <a
                        href={PERSONAL_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs sm:text-sm font-semibold text-[#140E1A] hover:text-[#6E0A4C] transition-colors"
                      >
                        {PERSONAL_INFO.whatsappNumber}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyPhone}
                    type="button"
                    title="Copy Phone"
                    className="p-2 rounded-lg bg-[#F2ECF8]/80 hover:bg-[#E2D8EC] text-[#4D3F59] hover:text-[#140E1A] transition-colors cursor-pointer"
                  >
                    {copiedPhone ? <Check className="w-4 h-4 text-[#8F1265]" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Instant WhatsApp Action */}
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 font-semibold text-xs tracking-wider uppercase bg-[#8F1265] hover:bg-[#6E0A4C] text-white rounded-xl transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(143,18,101,0.3)] hover:shadow-[0_0_30px_rgba(143,18,101,0.5)] cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Open Instant WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Social Media Profiles Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-[#FFFFFF]/60 border border-[#E2D8EC]/80 backdrop-blur-md">
              <div className="font-mono text-xs text-[#8F1265] uppercase tracking-wider mb-4 font-semibold">
                // Verified Social Profiles
              </div>
              <div className="grid grid-cols-3 gap-3">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 rounded-xl bg-[#FAF8FC]/60 border border-[#E2D8EC]/80 hover:border-[#8F1265]/60 hover:text-[#140E1A] text-[#4D3F59] transition-all flex flex-col items-center justify-center gap-2 group"
                  >
                    <div className="text-[#4D3F59] group-hover:text-[#8F1265] transition-colors">
                      {getSocialIcon(social.name)}
                    </div>
                    <span className="text-xs font-mono font-medium uppercase">
                      {social.name}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Dubai Operational Status */}
            <div className="p-4 rounded-xl bg-[#FAF8FC]/60 border border-[#E2D8EC]/80 flex items-center justify-between text-xs font-mono text-[#4D3F59]">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#8F1265]" />
                <span className="uppercase text-xs">Dubai Internet City / UAE</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#140E1A] font-semibold">
                <Clock className="w-3.5 h-3.5 text-[#8F1265]" />
                <span>UTC+4 GST</span>
              </div>
            </div>
          </div>

          {/* Right Direct Message Form */}
          <div className="lg:col-span-7 p-6 sm:p-9 rounded-2xl bg-[#FFFFFF]/60 border border-[#E2D8EC]/80 backdrop-blur-md">
            <div className="text-xs uppercase tracking-widest font-semibold text-[#8F1265] mb-2 font-mono">
              // Direct Dispatch
            </div>
            <h3 className="font-display font-bold text-2xl text-[#140E1A] mb-2">
              Send an Inquiry
            </h3>
            <p className="text-[#4D3F59] text-sm mb-6">
              Fill out the details below to dispatch your message directly or transmit through WhatsApp with high priority.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase font-semibold text-[#4D3F59] mb-2">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Tariq Al-Mansoor"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8FC]/70 border border-[#C8B8DA]/80 text-[#140E1A] placeholder:text-[#6E5E7A] text-sm focus:outline-none focus:border-[#8F1265] focus:ring-1 focus:ring-[#8F1265] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase font-semibold text-[#4D3F59] mb-2">
                    Your Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8FC]/70 border border-[#C8B8DA]/80 text-[#140E1A] placeholder:text-[#6E5E7A] text-sm focus:outline-none focus:border-[#8F1265] focus:ring-1 focus:ring-[#8F1265] transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase font-semibold text-[#4D3F59] mb-2">
                  Project Domain / Service Area
                </label>
                <select
                  value={formData.serviceInterest}
                  onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8FC] border border-[#C8B8DA]/80 text-[#140E1A] text-sm focus:outline-none focus:border-[#8F1265] focus:ring-1 focus:ring-[#8F1265] transition-all"
                >
                  <option value="Full-Stack Web Development">Full-Stack Web Development (React / Node / E-Commerce)</option>
                  <option value="Enterprise Network Engineering">Enterprise Network Engineering (Cisco / MikroTik / VPN)</option>
                  <option value="Windows Server & Active Directory">Windows Server &amp; Active Directory Infrastructure</option>
                  <option value="Standard Plan (AED 2,000)">Standard Plan (AED 2,000)</option>
                  <option value="Silver Plan (AED 5,000)">Silver Plan (AED 5,000)</option>
                  <option value="Premium Plan (AED 10,000)">Premium Plan (AED 10,000)</option>
                  <option value="General IT Support & Operations">General IT Support &amp; Retainer in Dubai</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase font-semibold text-[#4D3F59] mb-2">
                  Project Requirements / Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Outline your timeline, current architecture, and goals..."
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8FC]/70 border border-[#C8B8DA]/80 text-[#140E1A] placeholder:text-[#6E5E7A] text-sm focus:outline-none focus:border-[#8F1265] focus:ring-1 focus:ring-[#8F1265] transition-all resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 font-semibold text-xs tracking-wider uppercase text-white bg-[#8F1265] hover:bg-[#6E0A4C] rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(143,18,101,0.3)] hover:shadow-[0_0_30px_rgba(143,18,101,0.5)]"
                >
                  <Send className="w-4 h-4" />
                  <span>Dispatch Message via WhatsApp</span>
                </button>
              </div>

              {submitted && (
                <div className="p-3.5 rounded-xl border border-[#8F1265]/40 bg-[#FCEAF6]/40 text-[#140E1A] text-xs text-center flex items-center justify-center gap-2 font-mono">
                  <ShieldCheck className="w-4 h-4 text-[#8F1265]" />
                  <span>Message formatted &amp; transferring to WhatsApp secure pipeline!</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
