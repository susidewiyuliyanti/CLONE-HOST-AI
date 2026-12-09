import React from 'react';
import { useApp } from '../context/AppContext';

export const StatsBar: React.FC = () => {
  const { content } = useApp();
  const { stats } = content;

  return (
    <section className="bg-blue-600 text-white py-6 md:py-8 shadow-md relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 text-center divide-y md:divide-y-0 md:divide-x divide-blue-500/50">
          {stats.map((stat, idx) => (
            <div key={stat.id || idx} className={`flex flex-col items-center justify-center ${idx > 0 && idx % 2 === 0 ? 'pt-4 md:pt-0' : ''}`}>
              <div className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-white mb-0.5">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-blue-100">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
