import React from 'react';
import { useApp } from '../context/AppContext';
import { Tag, ArrowRight } from 'lucide-react';

export const AnnouncementBanner: React.FC = () => {
  const { content, setIsAuthModalOpen, setAuthMode } = useApp();

  if (!content.announcement?.enabled) return null;

  return (
    <aside aria-label="Pengumuman Promosi" className="bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 text-white text-xs sm:text-sm py-2 px-4 shadow-inner relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <span className="bg-amber-400 text-slate-900 font-bold px-2 py-0.5 rounded text-[11px] uppercase tracking-wider flex items-center gap-1 shadow-xs">
            <Tag className="w-3 h-3 text-amber-900" />
            {content.announcement.badge}
          </span>
          <span className="font-medium truncate max-w-xs sm:max-w-xl md:max-w-2xl">
            {content.announcement.text}
          </span>
        </div>
        <button
          onClick={() => {
            setAuthMode('claim');
            setIsAuthModalOpen(true);
          }}
          className="hidden sm:inline-flex items-center gap-1 font-semibold text-blue-100 hover:text-white underline underline-offset-2 transition-colors cursor-pointer text-xs"
        >
          Klaim Sekarang <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
};
