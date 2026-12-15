import React from 'react';

export const WhatsAppButton: React.FC = () => {
  const message = encodeURIComponent(
    "Hi Shariful, I visited your portfolio and would like to connect!"
  );
  const href = `https://wa.me/971521246594?text=${message}`;

  return (
    <a
      id="floating-whatsapp-btn"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp (+971 52 124 6594)"
      className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-40 group flex items-center gap-2.5 no-print"
    >
      <span className="relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#1EB958] text-white shadow-[0_10px_28px_rgba(37,211,102,0.42)] hover:shadow-[0_14px_34px_rgba(37,211,102,0.55)] hover:scale-105 active:scale-95 transition-all duration-200">
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20 pointer-events-none" />
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="w-7 h-7 relative z-10"
          aria-hidden="true"
        >
          <path d="M16.004 3C8.823 3 3 8.823 3 16.004c0 2.295.6 4.534 1.74 6.508L3 29l6.68-1.752A12.94 12.94 0 0 0 16.004 29C23.185 29 29 23.185 29 16.004 29 8.823 23.185 3 16.004 3zm0 23.797a10.78 10.78 0 0 1-5.502-1.506l-.395-.234-3.965 1.04 1.058-3.866-.257-.41A10.75 10.75 0 0 1 5.21 16.004c0-5.952 4.842-10.794 10.794-10.794 5.95 0 10.792 4.842 10.792 10.794 0 5.95-4.842 10.793-10.792 10.793zm5.92-8.084c-.325-.163-1.92-.948-2.217-1.056-.297-.108-.513-.163-.73.163-.216.325-.838 1.055-1.028 1.271-.19.216-.38.243-.704.08-.325-.162-1.37-.505-2.61-1.61-.965-.86-1.616-1.924-1.806-2.25-.19-.324-.02-.5.143-.662.146-.145.325-.38.487-.568.163-.19.217-.325.325-.541.108-.217.054-.406-.027-.569-.08-.162-.73-1.76-1-2.409-.264-.633-.532-.547-.73-.557l-.622-.01c-.216 0-.568.08-.865.405-.298.325-1.136 1.11-1.136 2.707 0 1.596 1.163 3.139 1.325 3.356.163.216 2.288 3.493 5.543 4.898.774.334 1.378.534 1.85.683.777.247 1.484.212 2.043.128.623-.093 1.92-.785 2.19-1.543.27-.758.27-1.408.19-1.543-.082-.135-.298-.216-.623-.379z" />
        </svg>
      </span>
      <span className="hidden sm:inline-flex items-center px-3 py-1.5 rounded-full bg-white border border-[#E2D8EC] text-[#140E1A] text-xs font-mono font-medium shadow-[0_8px_24px_rgba(20,14,26,0.12)] opacity-0 -translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 wa-tooltip">
        WhatsApp: +971 52 124 6594
      </span>
    </a>
  );
};
