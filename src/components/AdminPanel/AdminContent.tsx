import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileEdit,
  Megaphone,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  CheckCircle2,
  HelpCircle,
  Tag,
  Flame,
  Layout,
  ShieldCheck
} from 'lucide-react';
import { ContentConfig, FeatureItem, FaqItem, PricingPlan } from '../../types';

export const AdminContent: React.FC = () => {
  const { content, updateContent, resetContent, showToast } = useApp();

  // Local draft state for editing
  const [draft, setDraft] = useState<ContentConfig>(content);
  const [activeSection, setActiveSection] = useState<'branding' | 'hero' | 'stats' | 'features' | 'pricing' | 'faqs' | 'announcement' | 'cta'>('branding');

  // Handle draft update
  const handleSave = () => {
    updateContent(draft);
  };

  const handleReset = () => {
    if (window.confirm('Kembalikan semua konten ke default template asli?')) {
      resetContent();
      setDraft(content);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn text-left">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            Kelola Konten Website Real-Time
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Semua teks, harga, dan fitur yang diedit di sini langsung tampil secara instan di landing page publik.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="px-3.5 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800 rounded-xl border border-slate-300 dark:border-slate-700 transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Default</span>
          </button>

          <button
            onClick={handleSave}
            className="px-5 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-95 rounded-xl shadow-md shadow-blue-600/25 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" />
            <span>Terapkan Real-Time</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs for Content Sections */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {[
          { id: 'branding', label: 'Logo & Branding', icon: ShieldCheck },
          { id: 'hero', label: 'Hero Section', icon: Layout },
          { id: 'announcement', label: 'Promo Banner', icon: Megaphone },
          { id: 'stats', label: '4 Statistik Bar', icon: Tag },
          { id: 'features', label: 'Fitur Andalan', icon: CheckCircle2 },
          { id: 'pricing', label: 'Paket Harga', icon: Flame },
          { id: 'faqs', label: 'FAQ / Pertanyaan', icon: HelpCircle },
          { id: 'cta', label: 'CTA Banner Bawah', icon: FileEdit }
        ].map((sec) => {
          const Icon = sec.icon;
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id as any)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap transition-all cursor-pointer ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      {/* Form Editor Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-7 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        {/* 0. BRANDING & LOGO SETTINGS */}
        {activeSection === 'branding' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Pengaturan Identitas Brand
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Sesuaikan nama brand yang tampil di navigasi atas, footer, dan halaman resmi.
              </p>
            </div>

            {/* Brand Name Input */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Nama Brand / Teks Header
              </label>
              <input
                type="text"
                value={draft.branding?.brandName || ''}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    branding: {
                      ...draft.branding,
                      brandName: e.target.value
                    }
                  })
                }
                placeholder="CLONEHOST"
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>
        )}

        {/* 1. HERO SECTION EDITOR */}
        {activeSection === 'hero' && (
          <div className="space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Pengaturan Teks Hero Section Utama
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Badge Kecil Atas
              </label>
              <input
                type="text"
                value={draft.hero.badge}
                onChange={(e) =>
                  setDraft({ ...draft, hero: { ...draft.hero, badge: e.target.value } })
                }
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Judul Bagian 1
                </label>
                <input
                  type="text"
                  value={draft.hero.titlePart1}
                  onChange={(e) =>
                    setDraft({ ...draft, hero: { ...draft.hero, titlePart1: e.target.value } })
                  }
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">
                  Judul Teks Sorotan Biru
                </label>
                <input
                  type="text"
                  value={draft.hero.titleHighlight}
                  onChange={(e) =>
                    setDraft({ ...draft, hero: { ...draft.hero, titleHighlight: e.target.value } })
                  }
                  className="w-full px-3 py-2 text-xs rounded-lg border border-blue-400 dark:border-blue-500 bg-blue-50/50 dark:bg-blue-950/40 text-blue-950 dark:text-blue-200 focus:outline-none focus:border-blue-600 font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Judul Bagian 2
                </label>
                <input
                  type="text"
                  value={draft.hero.titlePart2}
                  onChange={(e) =>
                    setDraft({ ...draft, hero: { ...draft.hero, titlePart2: e.target.value } })
                  }
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Deskripsi Subtitle Hero
              </label>
              <textarea
                rows={3}
                value={draft.hero.subtitle}
                onChange={(e) =>
                  setDraft({ ...draft, hero: { ...draft.hero, subtitle: e.target.value } })
                }
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Teks Tombol CTA Utama (Biru)
                </label>
                <input
                  type="text"
                  value={draft.hero.ctaPrimaryText}
                  onChange={(e) =>
                    setDraft({ ...draft, hero: { ...draft.hero, ctaPrimaryText: e.target.value } })
                  }
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Teks Tombol Sekunder
                </label>
                <input
                  type="text"
                  value={draft.hero.ctaSecondaryText}
                  onChange={(e) =>
                    setDraft({ ...draft, hero: { ...draft.hero, ctaSecondaryText: e.target.value } })
                  }
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Subteks Keterangan Bawah
                </label>
                <input
                  type="text"
                  value={draft.hero.subnote}
                  onChange={(e) =>
                    setDraft({ ...draft, hero: { ...draft.hero, subnote: e.target.value } })
                  }
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Status Host Badge Image
                </label>
                <input
                  type="text"
                  value={draft.hero.liveBadgeText}
                  onChange={(e) =>
                    setDraft({ ...draft, hero: { ...draft.hero, liveBadgeText: e.target.value } })
                  }
                  className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>
          </div>
        )}

        {/* 2. PROMO BANNER EDITOR */}
        {activeSection === 'announcement' && (
          <div className="space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Pengaturan Flash Promo Banner (Paling Atas)
            </h3>

            <div className="flex items-center gap-2 mb-3">
              <input
                type="checkbox"
                id="bannerEnabled"
                checked={draft.announcement.enabled}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    announcement: { ...draft.announcement, enabled: e.target.checked }
                  })
                }
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <label htmlFor="bannerEnabled" className="text-xs font-bold text-slate-900 dark:text-slate-200 cursor-pointer">
                Tampilkan Flash Promo Banner di Website
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Teks Badge Promo (Kuning)
              </label>
              <input
                type="text"
                value={draft.announcement.badge}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    announcement: { ...draft.announcement, badge: e.target.value }
                  })
                }
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Pesan Promo / Pengumuman
              </label>
              <textarea
                rows={2}
                value={draft.announcement.text}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    announcement: { ...draft.announcement, text: e.target.value }
                  })
                }
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>
        )}

        {/* 3. STATS BAR EDITOR */}
        {activeSection === 'stats' && (
          <div className="space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Pengaturan 4 Angka Statistik Utama
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {draft.stats.map((stat, idx) => (
                <div key={stat.id || idx} className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700">
                  <div className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">
                    Statistik #{idx + 1}
                  </div>
                  <div className="space-y-2">
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                        Nilai / Angka
                      </label>
                      <input
                        type="text"
                        value={stat.value}
                        onChange={(e) => {
                          const updated = [...draft.stats];
                          updated[idx].value = e.target.value;
                          setDraft({ ...draft, stats: updated });
                        }}
                        className="w-full px-3 py-1.5 text-xs font-bold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-0.5">
                        Label Keterangan
                      </label>
                      <input
                        type="text"
                        value={stat.label}
                        onChange={(e) => {
                          const updated = [...draft.stats];
                          updated[idx].label = e.target.value;
                          setDraft({ ...draft, stats: updated });
                        }}
                        className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. FEATURES EDITOR */}
        {activeSection === 'features' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Pengaturan Fitur Andalan
              </h3>
              <button
                type="button"
                onClick={() => {
                  const newFeat: FeatureItem = {
                    id: 'feat-' + Date.now(),
                    title: 'Fitur Baru AI',
                    description: 'Deskripsi keunggulan fitur baru.',
                    active: true,
                    icon: 'clock'
                  };
                  setDraft({ ...draft, features: [...draft.features, newFeat] });
                }}
                className="px-3 py-1.5 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-blue-700 dark:text-blue-300 text-xs font-bold rounded-lg border border-blue-200 dark:border-blue-800/60 cursor-pointer flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Fitur</span>
              </button>
            </div>

            <div className="space-y-3">
              {draft.features.map((feat, idx) => (
                <div key={feat.id || idx} className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={feat.active}
                    onChange={(e) => {
                      const updated = [...draft.features];
                      updated[idx].active = e.target.checked;
                      setDraft({ ...draft, features: updated });
                    }}
                    className="w-4 h-4 mt-1 rounded text-blue-600 cursor-pointer"
                  />
                  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Judul Fitur"
                      value={feat.title}
                      onChange={(e) => {
                        const updated = [...draft.features];
                        updated[idx].title = e.target.value;
                        setDraft({ ...draft, features: updated });
                      }}
                      className="px-3 py-1.5 text-xs font-bold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    />
                    <input
                      type="text"
                      placeholder="Deskripsi Fitur"
                      value={feat.description}
                      onChange={(e) => {
                        const updated = [...draft.features];
                        updated[idx].description = e.target.value;
                        setDraft({ ...draft, features: updated });
                      }}
                      className="px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setDraft({
                        ...draft,
                        features: draft.features.filter((_, fIdx) => fIdx !== idx)
                      });
                    }}
                    className="p-1.5 text-slate-400 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. PRICING EDITOR */}
        {activeSection === 'pricing' && (
          <div className="space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Pengaturan Paket Harga & Benefit
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {draft.pricingPlans.map((plan, idx) => (
                <div
                  key={plan.id}
                  className={`p-4 rounded-xl border ${
                    plan.isPopular
                      ? 'border-blue-500 bg-blue-50/20 dark:bg-blue-950/30'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">{plan.name}</span>
                    <label className="text-[10px] flex items-center gap-1 font-bold text-blue-700 dark:text-blue-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={plan.isPopular || false}
                        onChange={(e) => {
                          const updated = draft.pricingPlans.map((p, pIdx) => ({
                            ...p,
                            isPopular: pIdx === idx ? e.target.checked : false
                          }));
                          setDraft({ ...draft, pricingPlans: updated });
                        }}
                        className="rounded text-blue-600"
                      />
                      <span>Paling Laku</span>
                    </label>
                  </div>

                  <div className="space-y-2 mb-3">
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Harga</label>
                      <input
                        type="text"
                        value={plan.price}
                        onChange={(e) => {
                          const updated = [...draft.pricingPlans];
                          updated[idx].price = e.target.value;
                          setDraft({ ...draft, pricingPlans: updated });
                        }}
                        className="w-full px-2.5 py-1 text-xs font-black rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400">Periode</label>
                      <input
                        type="text"
                        value={plan.period}
                        onChange={(e) => {
                          const updated = [...draft.pricingPlans];
                          updated[idx].period = e.target.value;
                          setDraft({ ...draft, pricingPlans: updated });
                        }}
                        className="w-full px-2.5 py-1 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 block mb-1">
                      Benefit (1 baris per item)
                    </label>
                    <textarea
                      rows={5}
                      value={plan.features.join('\n')}
                      onChange={(e) => {
                        const updated = [...draft.pricingPlans];
                        updated[idx].features = e.target.value.split('\n').filter(Boolean);
                        setDraft({ ...draft, pricingPlans: updated });
                      }}
                      className="w-full px-2.5 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. FAQ EDITOR */}
        {activeSection === 'faqs' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Pengaturan Pertanyaan Umum (FAQ)
              </h3>
              <button
                type="button"
                onClick={() => {
                  const newFaq: FaqItem = {
                    id: 'faq-' + Date.now(),
                    question: 'Pertanyaan baru?',
                    answer: 'Jawaban detail penjelasan di sini.',
                    order: draft.faqs.length + 1
                  };
                  setDraft({ ...draft, faqs: [...draft.faqs, newFaq] });
                }}
                className="px-3 py-1.5 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-blue-700 dark:text-blue-300 text-xs font-bold rounded-lg border border-blue-200 dark:border-blue-800/60 cursor-pointer flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah FAQ</span>
              </button>
            </div>

            <div className="space-y-3">
              {draft.faqs.map((faq, idx) => (
                <div key={faq.id || idx} className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">FAQ #{idx + 1}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setDraft({
                          ...draft,
                          faqs: draft.faqs.filter((_, fIdx) => fIdx !== idx)
                        });
                      }}
                      className="text-slate-400 hover:text-red-600 dark:hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={faq.question}
                    onChange={(e) => {
                      const updated = [...draft.faqs];
                      updated[idx].question = e.target.value;
                      setDraft({ ...draft, faqs: updated });
                    }}
                    className="w-full px-3 py-1.5 text-xs font-bold rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                  <textarea
                    rows={2}
                    value={faq.answer}
                    onChange={(e) => {
                      const updated = [...draft.faqs];
                      updated[idx].answer = e.target.value;
                      setDraft({ ...draft, faqs: updated });
                    }}
                    className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. CTA BANNER EDITOR */}
        {activeSection === 'cta' && (
          <div className="space-y-4">
            <h3 className="font-bold text-base text-slate-900 dark:text-white mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
              Pengaturan CTA Banner Hitam Bawah
            </h3>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Judul Utama
              </label>
              <input
                type="text"
                value={draft.ctaBanner.title}
                onChange={(e) =>
                  setDraft({ ...draft, ctaBanner: { ...draft.ctaBanner, title: e.target.value } })
                }
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Subteks
              </label>
              <textarea
                rows={2}
                value={draft.ctaBanner.subtitle}
                onChange={(e) =>
                  setDraft({ ...draft, ctaBanner: { ...draft.ctaBanner, subtitle: e.target.value } })
                }
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Teks Tombol
              </label>
              <input
                type="text"
                value={draft.ctaBanner.buttonText}
                onChange={(e) =>
                  setDraft({ ...draft, ctaBanner: { ...draft.ctaBanner, buttonText: e.target.value } })
                }
                className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>
        )}

        {/* Save Bar inside Card */}
        <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Perubahan draft akan langsung tersinkronisasi ke seluruh pengunjung website begitu Anda klik tombol simpan.
          </span>
          <button
            onClick={handleSave}
            className="px-6 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-95 rounded-xl shadow-md shadow-blue-600/25 transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Perubahan Sekarang</span>
          </button>
        </div>
      </div>
    </div>
  );
};
