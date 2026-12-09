import React from 'react';
import { useApp } from '../context/AppContext';
import { Check } from 'lucide-react';
import { PricingPlan } from '../types';

export const PricingSection: React.FC = () => {
  const { content, openCheckout } = useApp();
  const { pricingPlans } = content;

  return (
    <section id="harga" className="py-20 md:py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Pilih Paket Kamu
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Mulai gratis, upgrade kapan saja sesuai kebutuhan bisnismu.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {pricingPlans.map((plan: PricingPlan) => {
            const isPopular = plan.isPopular;

            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl transition-all duration-300 flex flex-col justify-between ${
                  isPopular
                    ? 'border-2 border-blue-600 shadow-xl shadow-blue-600/10 p-7 bg-white z-10 scale-100 md:-translate-y-2'
                    : 'border border-slate-200 shadow-xs p-7 bg-white hover:border-slate-300'
                }`}
              >
                {/* Popular Pill Badge on top edge */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-3.5 py-1 rounded-full shadow-md flex items-center gap-1">
                    <span>{plan.popularTag || '🔥 Paling Laku'}</span>
                  </div>
                )}

                <div>
                  {/* Plan Name */}
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
                      {plan.price}
                    </span>
                    <span className="text-sm font-medium text-slate-500">
                      {plan.period}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="h-px bg-slate-100 w-full mb-6" />

                  {/* Feature Checklist */}
                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-3 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-blue-600 flex-shrink-0 stroke-[2.5]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => openCheckout(plan)}
                  className={`w-full py-3 px-4 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                    plan.buttonVariant === 'solid' || isPopular
                      ? 'bg-blue-600 hover:bg-blue-700 active:scale-98 text-white shadow-md shadow-blue-600/25'
                      : 'bg-white hover:bg-slate-50 active:scale-98 text-slate-800 border border-slate-300 hover:border-slate-400'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
