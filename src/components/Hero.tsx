import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, Zap, Play, Radio } from 'lucide-react';
import liveHostStudioImage from '../assets/images/live_host_studio_1796799763897.jpg';

export const Hero: React.FC = () => {
  const { content, setIsAuthModalOpen, setAuthMode, setIsSimulatorOpen } = useApp();
  const { hero } = content;

  const scrollToSteps = () => {
    const el = document.getElementById('cara-kerja');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-[#0b0f19] text-white pt-12 pb-20 md:py-24 overflow-hidden border-b border-slate-800">
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline & Action */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/80 border border-blue-800/80 text-blue-300 text-xs font-semibold shadow-inner">
              <Zap className="w-3.5 h-3.5 text-blue-400" />
              <span>{hero.badge}</span>
            </div>

            {/* Main Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              {hero.titlePart1}
              <span className="text-blue-500 underline decoration-blue-500/40 underline-offset-8">
                {hero.titleHighlight}
              </span>
              {hero.titlePart2}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl">
              {hero.subtitle}
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                id="hero-cta-claim-btn"
                onClick={() => {
                  setAuthMode('claim');
                  setIsAuthModalOpen(true);
                }}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-base font-bold text-white bg-blue-600 hover:bg-blue-500 active:scale-98 shadow-lg shadow-blue-600/30 transition-all cursor-pointer group"
              >
                <span>{hero.ctaPrimaryText}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={scrollToSteps}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 text-blue-400" />
                <span>{hero.ctaSecondaryText}</span>
              </button>
            </div>

            {/* Subnote */}
            <p className="text-xs text-slate-400 font-medium tracking-wide">
              {hero.subnote}
            </p>
          </div>

          {/* Right Column: Hero Visual & Interactive Badge */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Card Container */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-700/60 shadow-2xl bg-gradient-to-br from-slate-900/90 via-blue-950/40 to-slate-900/90 p-3 group">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-blue-950/60 border border-blue-900/40">
                  <img
                    src={liveHostStudioImage}
                    alt="Host Live TikTok, Shopee & Website Perusahaan"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

                  {/* Interactive Trigger Button inside Image */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      onClick={() => setIsSimulatorOpen(true)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-blue-600/90 hover:bg-blue-600 text-white font-bold text-xs shadow-xl backdrop-blur-md transition-all hover:scale-105 cursor-pointer border border-blue-400/40"
                    >
                      <Radio className="w-3.5 h-3.5 text-white animate-pulse" />
                      <span>Coba Simulasi Live Multi-Platform</span>
                    </button>
                  </div>
                </div>

                {/* Floating Status Badge */}
                <div className="absolute -bottom-3 left-6 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white shadow-xl shadow-blue-600/40 border border-blue-400/40">
                  <span className="flex h-2.5 w-2.5 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
                  </span>
                  <div className="flex items-center gap-1 text-xs font-bold">
                    <span className="text-blue-100 font-medium">TikTok • Shopee • Web •</span>
                    <span className="text-white font-extrabold">{hero.liveBadgeText}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
