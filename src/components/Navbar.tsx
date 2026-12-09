import React from 'react';
import { useApp } from '../context/AppContext';
import { Radio } from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    content,
    isAdminMode,
    setIsAdminMode,
    setIsAuthModalOpen,
    setAuthMode,
    setIsSimulatorOpen,
    users
  } = useApp();

  const liveUsersCount = users.filter((u) => u.status === 'live').length;

  const scrollToSection = (id: string) => {
    if (isAdminMode) {
      setIsAdminMode(false);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => {
              setIsAdminMode(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center cursor-pointer group text-left"
          >
            <span className="font-extrabold text-xl tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
              {content.branding?.brandName || 'CLONEHOST'}
            </span>
          </button>

          {/* Navigation Links (Desktop) */}
          {!isAdminMode && (
            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600 ml-4">
              <button
                onClick={() => scrollToSection('cara-kerja')}
                className="hover:text-blue-600 transition-colors cursor-pointer"
              >
                Cara Kerja
              </button>
              <button
                onClick={() => scrollToSection('fitur')}
                className="hover:text-blue-600 transition-colors cursor-pointer"
              >
                Fitur
              </button>
              <button
                onClick={() => scrollToSection('harga')}
                className="hover:text-blue-600 transition-colors cursor-pointer"
              >
                Harga
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="hover:text-blue-600 transition-colors cursor-pointer"
              >
                FAQ
              </button>
            </nav>
          )}
        </div>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Live Simulator Preview Button */}
          {!isAdminMode && (
            <button
              onClick={() => setIsSimulatorOpen(true)}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 transition-colors cursor-pointer"
            >
              <Radio className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
              <span>Simulasi Live ({liveUsersCount} Aktif)</span>
            </button>
          )}

          {/* User Auth Buttons */}
          {!isAdminMode && (
            <>
              <button
                onClick={() => {
                  setAuthMode('login');
                  setIsAuthModalOpen(true);
                }}
                className="text-sm font-semibold text-slate-700 hover:text-blue-600 px-3 py-2 transition-colors cursor-pointer"
              >
                Masuk
              </button>
              <button
                onClick={() => {
                  setAuthMode('claim');
                  setIsAuthModalOpen(true);
                }}
                className="inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-95 shadow-sm shadow-blue-600/30 transition-all cursor-pointer"
              >
                Daftar Gratis
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
