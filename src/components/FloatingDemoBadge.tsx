import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Radio, X, ArrowRight } from 'lucide-react';

export const FloatingDemoBadge: React.FC = () => {
  const {
    setIsSimulatorOpen,
    setIsAuthModalOpen,
    setAuthMode
  } = useApp();

  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  return (
    <div className="hidden md:block fixed bottom-5 left-5 z-40 max-w-xs sm:max-w-sm animate-bounce-short">
      <div className="bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-2xl border border-slate-200/90 text-left flex items-start gap-3 relative">
        {/* Close Button */}
        <button
          onClick={() => setIsDismissed(true)}
          className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 p-0.5 cursor-pointer"
          title="Tutup"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
          <Radio className="w-4 h-4" />
        </div>

        <div className="pr-4">
          <p className="text-xs text-slate-700 font-medium leading-snug">
            Ingin lihat cara kerjanya? Coba <strong>Simulasi Live</strong> atau klaim 3 jam gratis sekarang.
          </p>

          <div className="mt-2.5 flex items-center gap-1.5 flex-wrap">
            <button
              onClick={() => setIsSimulatorOpen(true)}
              className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1 cursor-pointer"
            >
              <Radio className="w-3 h-3 text-emerald-600" />
              <span>Simulasi Live</span>
            </button>

            <button
              onClick={() => {
                setAuthMode('claim');
                setIsAuthModalOpen(true);
              }}
              className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-1 shadow-xs cursor-pointer"
            >
              <ArrowRight className="w-3 h-3" />
              <span>Coba 3 Jam Gratis</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
