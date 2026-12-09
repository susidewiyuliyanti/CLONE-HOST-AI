import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Video, Link2, Play, CheckCircle2, UploadCloud, Radio } from 'lucide-react';

export const StepsSection: React.FC = () => {
  const { content, setIsSimulatorOpen, setIsAuthModalOpen, setAuthMode } = useApp();
  const { steps } = content;
  const [activeTabDemo, setActiveTabDemo] = useState<number | null>(null);

  const getIcon = (iconType: string) => {
    switch (iconType) {
      case 'video':
        return <Video className="w-6 h-6 text-blue-600" />;
      case 'link':
        return <Link2 className="w-6 h-6 text-blue-600" />;
      case 'play':
      default:
        return <Play className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <section id="cara-kerja" className="py-20 md:py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Cukup 3 Langkah
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Dari upload video sampai jualan otomatis, semudah ini.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, idx) => (
            <div
              key={step.id || idx}
              onClick={() => setActiveTabDemo(activeTabDemo === step.stepNumber ? null : step.stepNumber)}
              className={`group bg-white rounded-2xl p-6 sm:p-7 border transition-all duration-300 text-left cursor-pointer relative overflow-hidden ${
                activeTabDemo === step.stepNumber
                  ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-lg'
                  : 'border-slate-200 hover:border-blue-300 hover:shadow-md'
              }`}
            >
              {/* Step indicator top right */}
              <div className="absolute top-5 right-5 text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                Langkah {step.stepNumber}
              </div>

              {/* Icon Container with light blue square */}
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform">
                {getIcon(step.icon)}
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-slate-900 mb-2.5">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-sm text-slate-600 leading-relaxed">
                {step.description}
              </p>

              {/* Mini interactive preview trigger */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
                <span>{activeTabDemo === step.stepNumber ? 'Tutup Petunjuk' : 'Lihat Simulasi'}</span>
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </div>

              {/* Expandable Step interactive details */}
              {activeTabDemo === step.stepNumber && (
                <div className="mt-4 p-3.5 bg-blue-50/60 rounded-xl border border-blue-100 text-xs text-slate-700 space-y-2 animate-fadeIn">
                  {step.stepNumber === 1 && (
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 font-bold text-blue-900">
                        <UploadCloud className="w-3.5 h-3.5 text-blue-600" />
                        <span>Format Video: MP4 / MOV (Selfie vertikal)</span>
                      </div>
                      <p className="text-slate-600">AI otomatis mengekstrak artikulasi bibir, mimik ekspresi, dan timbre suara dalam 3 menit.</p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setAuthMode('claim');
                          setIsAuthModalOpen(true);
                        }}
                        className="w-full mt-2 py-1.5 px-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 text-center block cursor-pointer"
                      >
                        Upload Video Coba Sekarang
                      </button>
                    </div>
                  )}

                  {step.stepNumber === 2 && (
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 font-bold text-blue-900">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Support TikTok Live, Shopee Live & API Website</span>
                      </div>
                      <p className="text-slate-600">Masukkan Stream Key TikTok / Shopee Seller Center serta URL Webhook atau Embed Widget untuk sinkronisasi katalog & stok website perusahaan.</p>
                    </div>
                  )}

                  {step.stepNumber === 3 && (
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 font-bold text-blue-900">
                        <Radio className="w-3.5 h-3.5 text-blue-600" />
                        <span>Multi-Channel Live Langsung On-Air</span>
                      </div>
                      <p className="text-slate-600">Host menyapa penonton, membalas chat, menyematkan keranjang TikTok/Shopee, dan menyinkronkan checkout website perusahaan otomatis.</p>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsSimulatorOpen(true);
                        }}
                        className="w-full mt-2 py-1.5 px-3 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 text-center flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Play className="w-3 h-3" />
                        <span>Buka Layar Live Simulator</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
