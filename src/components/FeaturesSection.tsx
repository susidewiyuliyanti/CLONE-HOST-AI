import React from 'react';
import { useApp } from '../context/AppContext';
import { User, Mic, MessageSquare, Pin, Clock, Check, Globe } from 'lucide-react';

export const FeaturesSection: React.FC = () => {
  const { content, setIsSimulatorOpen } = useApp();
  const { features } = content;

  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case 'face':
        return <User className="w-5 h-5 text-white" />;
      case 'mic':
        return <Mic className="w-5 h-5 text-white" />;
      case 'globe':
        return <Globe className="w-5 h-5 text-white" />;
      case 'message':
        return <MessageSquare className="w-5 h-5 text-white" />;
      case 'pin':
        return <Pin className="w-5 h-5 text-white" />;
      case 'clock':
      default:
        return <Clock className="w-5 h-5 text-white" />;
    }
  };

  return (
    <section id="fitur" className="py-20 md:py-24 bg-slate-50/70 border-b border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Fitur Andalan
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Semua yang kamu butuh untuk jualan otomatis di TikTok, Shopee, dan Website Perusahaan.
          </p>
        </div>

        {/* Feature List Container Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden divide-y divide-slate-100">
          {features
            .filter((f) => f.active)
            .map((feature, idx) => (
              <div
                key={feature.id || idx}
                className="p-5 sm:p-6 flex items-start gap-4 sm:gap-5 hover:bg-slate-50/80 transition-colors group cursor-pointer"
                onClick={() => setIsSimulatorOpen(true)}
              >
                {/* Icon with Solid Blue Background like screenshot */}
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0 shadow-sm shadow-blue-600/30 group-hover:scale-105 transition-transform">
                  {getFeatureIcon(feature.icon)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900">
                      {feature.title}
                    </h3>
                    {/* Blue checkmark like screenshot */}
                    <Check className="w-4 h-4 text-blue-600 stroke-[3]" />
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Arrow hint on hover */}
                <div className="hidden sm:flex items-center text-xs font-semibold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity self-center">
                  <span>Lihat Demo</span>
                  <span className="ml-1">→</span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};
