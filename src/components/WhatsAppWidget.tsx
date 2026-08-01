import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/content';
import { MessageSquare, X } from 'lucide-react';

export const WhatsAppWidget: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState<boolean>(true);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
      {showTooltip && (
        <div className="bg-slate-900/95 border border-emerald-500/40 text-white p-3 rounded-2xl shadow-xl max-w-xs text-xs backdrop-blur-md relative animate-bounce">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-slate-800 rounded-full text-slate-400 hover:text-white flex items-center justify-center border border-slate-700"
          >
            <X className="w-3 h-3" />
          </button>
          <div className="font-bold text-emerald-400 flex items-center gap-1.5 mb-0.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>Need Quick Answers?</span>
          </div>
          <p className="text-slate-300">Chat directly with a WILLSTECH developer on WhatsApp!</p>
        </div>
      )}

      <a
        href={COMPANY_INFO.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="w-14 h-14 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow-lg shadow-emerald-500/30 hover:scale-110 active:scale-95 transition-all duration-300 group"
        aria-label="Chat on WhatsApp"
        id="whatsapp-floating-btn"
      >
        <MessageSquare className="w-7 h-7 fill-slate-950 stroke-slate-950 group-hover:rotate-12 transition-transform" />
      </a>
    </div>
  );
};
