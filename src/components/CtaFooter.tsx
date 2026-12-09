import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, Heart } from 'lucide-react';

export const CtaFooter: React.FC = () => {
  const { content, setIsAuthModalOpen, setAuthMode, setIsCsOpen } = useApp();
  const { ctaBanner, footer } = content;

  return (
    <footer className="bg-black text-white">
      {/* Dark Call-to-Action Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {ctaBanner.title}
          </h2>
          <p className="text-base text-slate-300 font-normal leading-relaxed">
            {ctaBanner.subtitle}
          </p>
          <div className="pt-2">
            <button
              onClick={() => {
                setAuthMode('claim');
                setIsAuthModalOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-base font-bold text-white bg-blue-600 hover:bg-blue-500 active:scale-98 shadow-xl shadow-blue-600/30 transition-all cursor-pointer group"
            >
              <span>{ctaBanner.buttonText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Thin Divider */}
      <div className="border-t border-slate-900" />

      {/* Main Footer Bottom */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex items-center">
          <span className="font-extrabold text-lg tracking-tight text-white">
            {content.branding?.brandName || 'CLONEHOST'}
          </span>
        </div>

        {/* Copyright & Tagline */}
        <div className="text-xs text-slate-400 flex flex-col sm:flex-row items-center gap-2 text-center">
          <span>{footer.copyright}</span>
          <span className="hidden sm:inline">•</span>
          <span className="flex items-center gap-1 text-slate-400">
            Dibuat dengan <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> untuk Live TikTok, Shopee & Website Perusahaan
          </span>
        </div>

        {/* Quick Footer Links */}
        <div className="flex items-center gap-4 text-xs font-semibold text-slate-400">
          <span className="hover:text-slate-200 cursor-pointer">Syarat & Ketentuan</span>
          <span>•</span>
          <button
            onClick={() => setIsCsOpen(true)}
            className="hover:text-blue-400 transition-colors cursor-pointer"
          >
            Bantuan 24/7 (Customer Service)
          </button>
        </div>
      </div>
    </footer>
  );
};
