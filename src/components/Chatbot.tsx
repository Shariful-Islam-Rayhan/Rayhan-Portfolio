import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  MessageSquare, 
  Phone, 
  Mail, 
  ExternalLink, 
  Sparkles, 
  ChevronDown, 
  User, 
  Check, 
  HelpCircle,
  Clock,
  ArrowRight
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, CERTIFICATIONS, PRICING_PLANS } from '../data/portfolioData';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  actionType?: 'agent' | 'projects' | 'pricing' | 'skills' | 'general';
}

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: `Hello! 👋 I am **Shariful's Virtual Assistant**.\n\nI can explain his **enterprise IT leadership, 11 live website projects, technical certifications, and services**.\n\nIf you want to speak with him directly, simply type **"talk to agent"** or tap below!`,
      timestamp: 'Just now',
      actionType: 'general'
    }
  ]);

  const quickPrompts = [
    { label: '💬 Talk to Agent', query: 'talk to agent' },
    { label: '🌐 Live Projects', query: 'what projects has he built?' },
    { label: '🛠️ Core Skills', query: 'what are his technical skills?' },
    { label: '💰 Pricing Plans', query: 'what are the pricing plans?' },
    { label: '📜 Certifications', query: 'what certifications does he hold?' },
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setUnreadCount(0);
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen, messages, isTyping]);

  const handleSendMessage = (customText?: string) => {
    const textToSend = (customText || inputValue).trim();
    if (!textToSend) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!customText) setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      generateBotResponse(textToSend.toLowerCase());
      setIsTyping(false);
    }, 700);
  };

  const generateBotResponse = (lowerText: string) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    let botReply = '';
    let actionType: Message['actionType'] = 'general';

    // 1. Check for "talk to agent" / contact / whatsapp / email
    if (
      lowerText.includes('agent') ||
      lowerText.includes('talk to agent') ||
      lowerText.includes('human') ||
      lowerText.includes('contact') ||
      lowerText.includes('whatsapp') ||
      lowerText.includes('email') ||
      lowerText.includes('phone') ||
      lowerText.includes('call') ||
      lowerText.includes('hire') ||
      lowerText.includes('reach') ||
      lowerText.includes('connect')
    ) {
      actionType = 'agent';
      botReply = `I'd be glad to connect you directly with **Shariful Islam Rayhan**!\n\nHere are his direct contact channels:\n\n📱 **WhatsApp**: [+971 52 124 6594](https://wa.me/971521246594?text=Hi%20Shariful,%20I%20am%20reaching%20out%20from%20your%20portfolio%20chatbot)\n✉️ **Email**: [Shariful.rayhan.bd@gmail.com](mailto:Shariful.rayhan.bd@gmail.com)\n🏢 **Operations**: ICT International LLC, Dubai, UAE\n\nYou can click the button below to start a direct WhatsApp conversation right now!`;
    } 
    // 2. Check for projects / work / websites
    else if (
      lowerText.includes('project') || 
      lowerText.includes('work') || 
      lowerText.includes('website') || 
      lowerText.includes('deploy') || 
      lowerText.includes('vokre') || 
      lowerText.includes('kirad') || 
      lowerText.includes('zilk') || 
      lowerText.includes('nextpath') || 
      lowerText.includes('ict')
    ) {
      actionType = 'projects';
      botReply = `Shariful has architected and launched **11 live production deployments** across 4 key sectors:\n\n` +
        `• **Enterprise & IT**: [ICT International LLC](https://ict-international.ae/), [Nextpath.ae](https://nextpath.ae/), [Nexttech.ae](https://nexttech.ae/), [Nextgenfe.ae](https://nextgenfe.ae/)\n` +
        `• **E-Commerce Platforms**: [Vokre.pt](https://vokre.pt/) (European fashion), [Kirad.pk](https://kirad.pk/) (Retail marketplace), [Wasti.pk](https://wasti.pk/) (Bespoke leather goods)\n` +
        `• **AI & Innovation**: [Zilk.ai](https://zilk.ai/) & [Caltor.ai](https://caltor.ai/)\n` +
        `• **Global Trade & Real Estate**: [PJS Global](http://pjsglobal.com/) & [Pasha1.com](https://pasha1.com/)\n\n` +
        `Would you like to speak to Shariful about building a similar platform?`;
    }
    // 3. Check for skills / technology / network / cisco
    else if (
      lowerText.includes('skill') || 
      lowerText.includes('stack') || 
      lowerText.includes('tech') || 
      lowerText.includes('cisco') || 
      lowerText.includes('mikrotik') || 
      lowerText.includes('network') || 
      lowerText.includes('server') || 
      lowerText.includes('react')
    ) {
      actionType = 'skills';
      botReply = `Shariful has a unique 3-in-1 mastery combining **Hardware Precision, Systems Engineering & Full-Stack Web**:\n\n` +
        `1. **Network Engineering**: Cisco IOS (CCNA), MikroTik RouterOS (MTCNA), VLAN segmentation, BGP/OSPF, IPsec & WireGuard site-to-site VPNs.\n` +
        `2. **IT Infrastructure & Cloud**: Windows Server 2022, Active Directory (AD DS), Group Policy (GPO), VMware vSphere, Google Cloud Platform (Cloud Architect).\n` +
        `3. **Modern Web Development**: React, TypeScript, Node.js, Express, REST APIs, Tailwind CSS, high-conversion e-commerce engines.`;
    }
    // 4. Check for pricing / cost / rates
    else if (
      lowerText.includes('price') || 
      lowerText.includes('cost') || 
      lowerText.includes('plan') || 
      lowerText.includes('rate') || 
      lowerText.includes('quote') || 
      lowerText.includes('fee')
    ) {
      actionType = 'pricing';
      botReply = `Shariful offers three clear, transparent delivery packages:\n\n` +
        `• **Standard Plan**: 2,000 AED (~$545) — Ideal for startups & small offices (Web presence, DNS & email, basic Cisco/MikroTik router setup).\n` +
        `• **Silver Plan (Most Popular)**: 5,000 AED (~$1,360) — Full-stack web application, multi-VLAN corporate network, active directory & firewall integration.\n` +
        `• **Platinum Plan**: 10,000 AED (~$2,720) — Complete enterprise IT transformation, high-availability architecture, multi-branch VPN, & 60 days dedicated SLA.\n\n` +
        `Would you like a tailored quote for your exact requirements?`;
    }
    // 5. Check for certifications / accreditations
    else if (
      lowerText.includes('cert') || 
      lowerText.includes('accredit') || 
      lowerText.includes('qualification') || 
      lowerText.includes('gcp') || 
      lowerText.includes('vmware') || 
      lowerText.includes('mcp')
    ) {
      botReply = `Shariful holds verified enterprise accreditations:\n\n` +
        `• **Google Cloud Certified** - Professional Cloud Architect (Valid till 2027)\n` +
        `• **VMware Certified Professional 6.5** - Data Center Virtualization (Valid till 2027)\n` +
        `• **Microsoft Certified Professional (MCP)**\n` +
        `• **Cisco Networking Academy** - Introduction to Cybersecurity\n` +
        `• **Cisco Systems** - CCNA Routing & Switching\n` +
        `• **MikroTik** - MTCNA RouterOS Certified\n` +
        `• **IIDE** - MasterClass: AI in Digital Marketing\n` +
        `• **LastPass Business** - End User Training\n` +
        `• **PSI Global Training** - GPS Global Proctoring System & TCA Incident Reports`;
    }
    // 6. About him / location
    else if (
      lowerText.includes('who') || 
      lowerText.includes('shariful') || 
      lowerText.includes('rayhan') || 
      lowerText.includes('location') || 
      lowerText.includes('dubai')
    ) {
      botReply = `**Shariful Islam Rayhan** is a Senior IT Professional providing **Senior IT Leadership** at **ICT International LLC in Dubai, UAE**.\n\nHe holds a Bachelor's in Computer Science & IT and has led 35+ enterprise deployments across UAE and internationally.\n\nLanguages: English, Hindi, Urdu, and Bengali.`;
    }
    // 7. General Fallback
    else {
      botReply = `Thank you for asking! Shariful specializes in **Senior IT Leadership, enterprise networking (Cisco/MikroTik), system architecture, and modern full-stack web applications**.\n\nWould you like me to connect you with him on WhatsApp? Just say **"talk to agent"** or click below!`;
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: botReply,
        timestamp: time,
        actionType
      }
    ]);
  };

  return (
    <>
      {/* Floating Launcher Button at Bottom Left */}
      <div className="fixed bottom-4 sm:bottom-6 left-4 sm:left-6 z-50 no-print flex flex-col items-start">
        {!isOpen && (
          <div className="mb-2 hidden sm:flex items-center gap-2 bg-[#FFFFFF]/95 border border-[#8F1265]/40 px-3 py-1.5 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.4)] backdrop-blur-md animate-bounce text-xs text-[#140E1A] font-mono">
            <span className="w-2 h-2 rounded-full bg-[#0D6B4A] animate-pulse" />
            <span>Chat with Shariful's Assistant</span>
          </div>
        )}

        <button
          id="chatbot-toggle-button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'Close chat assistant' : 'Open chat assistant'}
          className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-tr from-[#8F1265] to-[#8F1265] hover:from-[#8F1265] hover:to-[#8F1265] text-[#140E1A] flex items-center justify-center shadow-[0_0_25px_rgba(143,18,101,0.5)] border border-[#8F1265]/40 hover:scale-105 active:scale-95 transition-all cursor-pointer group"
        >
          {isOpen ? (
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-[#140E1A]" />
          ) : (
            <>
              <Bot className="w-6 h-6 sm:w-7 sm:h-7 text-[#140E1A] group-hover:rotate-6 transition-transform" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-red-500 text-white font-mono text-[9px] sm:text-[10px] font-bold flex items-center justify-center border-2 border-[#FAF8FC] animate-pulse">
                  {unreadCount}
                </span>
              )}
            </>
          )}
        </button>
      </div>

      {/* Chat Window Panel at Bottom Left */}
      {isOpen && (
        <div 
          id="chatbot-window-panel"
          className="fixed bottom-18 sm:bottom-24 left-3 sm:left-6 z-50 w-[calc(100vw-1.5rem)] sm:w-[410px] max-h-[78vh] sm:max-h-[600px] h-[480px] sm:h-[520px] bg-[#FAF8FC]/95 border border-[#E2D8EC] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200"
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#FFFFFF]/90 border-b border-[#E2D8EC] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-xl bg-[#8F1265]/20 border border-[#8F1265]/40 flex items-center justify-center text-[#8F1265] shadow-[0_0_12px_rgba(143,18,101,0.3)]">
                  <Bot className="w-5 h-5 text-[#8F1265]" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#0D6B4A] border-2 border-[#E2D8EC]" />
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-display font-bold text-sm text-[#140E1A]">
                    Shariful's Virtual Assistant
                  </h3>
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-mono bg-[#FCEAF6] text-[#8F1265] border border-[#8F1265]/40">
                    AI
                  </span>
                </div>
                <p className="text-[11px] text-[#4D3F59] font-mono">
                  ICT International &bull; Online
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                id="chatbot-close-button"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-lg text-[#4D3F59] hover:text-[#140E1A] hover:bg-[#F2ECF8] flex items-center justify-center transition-colors"
                title="Minimize chat"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 font-sans text-xs sm:text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-lg bg-[#FCEAF6] border border-[#8F1265]/60 flex items-center justify-center text-[#8F1265] shrink-0 mt-0.5">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#8F1265] text-white rounded-br-none shadow-[0_2px_10px_rgba(143,18,101,0.3)]'
                      : 'bg-[#FFFFFF]/90 border border-[#E2D8EC]/90 text-[#140E1A] rounded-bl-none shadow-sm'
                  }`}
                >
                  <div className="whitespace-pre-line break-words">
                    {msg.text.split('\n').map((paragraph, pIdx) => {
                      // Format bold markdown **text**
                      const parts = paragraph.split(/(\*\*.*?\*\*)/g);
                      return (
                        <p key={pIdx} className={pIdx > 0 ? 'mt-1.5' : ''}>
                          {parts.map((part, partIdx) => {
                            if (part.startsWith('**') && part.endsWith('**')) {
                              return (
                                <strong key={partIdx} className="font-semibold text-[#140E1A]">
                                  {part.slice(2, -2)}
                                </strong>
                              );
                            }
                            // Basic link parsing [text](url)
                            const linkMatch = part.match(/\[(.*?)\]\((.*?)\)/);
                            if (linkMatch) {
                              const before = part.substring(0, linkMatch.index);
                              const linkText = linkMatch[1];
                              const linkUrl = linkMatch[2];
                              const after = part.substring((linkMatch.index || 0) + linkMatch[0].length);
                              return (
                                <span key={partIdx}>
                                  {before}
                                  <a
                                    href={linkUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-[#8F1265] hover:text-[#6E0A4C] underline font-medium"
                                  >
                                    {linkText}
                                  </a>
                                  {after}
                                </span>
                              );
                            }
                            return part;
                          })}
                        </p>
                      );
                    })}
                  </div>

                  {/* Action Button: When user or bot mentions agent/WhatsApp */}
                  {msg.actionType === 'agent' && (
                    <div className="mt-3 pt-2.5 border-t border-[#E2D8EC]/80 space-y-2">
                      <a
                        href={PERSONAL_INFO.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#0D6B4A] hover:bg-[#0D6B4A] text-white font-medium text-xs shadow-md transition-all font-mono"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Chat Directly on WhatsApp</span>
                        <ExternalLink className="w-3 h-3 ml-auto opacity-70" />
                      </a>

                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="w-full flex items-center justify-center gap-2 px-3 py-1.5 rounded-xl bg-[#F2ECF8] hover:bg-[#E2D8EC] text-[#140E1A] text-xs transition-colors font-mono"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#8F1265]" />
                        <span>Send Direct Email</span>
                        <ArrowRight className="w-3 h-3 ml-auto opacity-70" />
                      </a>
                    </div>
                  )}

                  <div className={`text-[10px] font-mono mt-1 text-right ${msg.sender === 'user' ? 'text-[#6E0A4C]/70' : 'text-[#6E5E7A]'}`}>
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2.5 justify-start">
                <div className="w-7 h-7 rounded-lg bg-[#FCEAF6] border border-[#8F1265]/60 flex items-center justify-center text-[#8F1265] shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-[#FFFFFF] border border-[#E2D8EC] rounded-2xl rounded-bl-none px-4 py-3 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8F1265] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8F1265] animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8F1265] animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Carousel */}
          <div className="px-3 py-2 bg-[#FFFFFF]/50 border-t border-[#E2D8EC]/60 flex gap-1.5 overflow-x-auto no-scrollbar">
            {quickPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt.query)}
                className="px-2.5 py-1 rounded-full bg-[#F2ECF8]/90 hover:bg-[#6E0A4C] hover:text-white text-[#4D3F59] text-[11px] whitespace-nowrap transition-colors border border-[#C8B8DA] font-mono cursor-pointer shrink-0"
              >
                {prompt.label}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-[#FFFFFF]/90 border-t border-[#E2D8EC]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                ref={inputRef}
                id="chatbot-input-field"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about projects, skills, or say 'talk to agent'..."
                className="flex-1 bg-[#FAF8FC] border border-[#E2D8EC] focus:border-[#8F1265] rounded-xl px-3.5 py-2.5 text-xs text-[#140E1A] placeholder-[#6E5E7A] focus:outline-none transition-colors"
              />
              <button
                id="chatbot-send-button"
                type="submit"
                disabled={!inputValue.trim()}
                className="w-9 h-9 rounded-xl bg-[#8F1265] hover:bg-[#6E0A4C] disabled:opacity-40 text-white flex items-center justify-center transition-all cursor-pointer shadow-sm shrink-0"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
