import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, CheckCircle2 } from 'lucide-react';
import { UserPlan, LivePlatform } from '../types';

export const AuthModal: React.FC = () => {
  const {
    content,
    isAuthModalOpen,
    setIsAuthModalOpen,
    authMode,
    setAuthMode,
    addUser,
    showToast
  } = useApp();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tiktokHandle: '',
    shopeeHandle: '',
    websiteUrl: '',
    platforms: ['TikTok', 'Shopee', 'Website'] as LivePlatform[],
    plan: 'Free Trial' as UserPlan,
    password: ''
  });

  const [isSuccessClaim, setIsSuccessClaim] = useState(false);

  if (!isAuthModalOpen) return null;

  const togglePlatform = (platform: LivePlatform) => {
    setFormData((prev) => {
      const exists = prev.platforms.includes(platform);
      if (exists && prev.platforms.length === 1) return prev;
      return {
        ...prev,
        platforms: exists
          ? prev.platforms.filter((p) => p !== platform)
          : [...prev.platforms, platform]
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (authMode === 'claim' || authMode === 'register') {
      if (!formData.name || !formData.email || (!formData.tiktokHandle && !formData.shopeeHandle && !formData.websiteUrl)) {
        showToast('Mohon lengkapi nama, email, dan minimal satu akun toko / domain website.');
        return;
      }

      const handleFallback = formData.tiktokHandle || formData.shopeeHandle || formData.websiteUrl;

      // Add user to state and real-time database
      addUser({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || '08123456789',
        tiktokHandle: handleFallback.startsWith('@') || handleFallback.includes('.') ? handleFallback : `@${handleFallback}`,
        shopeeHandle: formData.shopeeHandle || undefined,
        websiteUrl: formData.websiteUrl || undefined,
        platforms: formData.platforms,
        plan: formData.plan,
        remainingHours: formData.plan === 'Free Trial' ? 3 : 100,
        totalHoursUsed: 0,
        avatarCount: 1,
        streamKeyConfigured: true,
        status: 'active'
      });

      setIsSuccessClaim(true);
      setTimeout(() => {
        setIsSuccessClaim(false);
        setIsAuthModalOpen(false);
      }, 2000);
    } else {
      // Login mode
      showToast('Berhasil masuk!');
      setIsAuthModalOpen(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden text-left">
        {/* Close Button */}
        <button
          onClick={() => {
            setIsAuthModalOpen(false);
            setIsSuccessClaim(false);
          }}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccessClaim ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Selamat! 3 Jam Gratis Anda Aktif!
            </h3>
            <p className="text-sm text-slate-600">
              Akun TikTok <strong>{formData.tiktokHandle}</strong> telah terdaftar. Data Anda sudah tersinkronisasi langsung ke sistem secara real-time.
            </p>
          </div>
        ) : (
          <div className="p-6 sm:p-8">
            {/* Header */}
            <div className="flex items-center gap-2 mb-4">
              <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                {content.branding?.brandName || 'CloneHost'} Official
              </div>
            </div>

            <h3 className="text-2xl font-extrabold text-slate-900 mb-1.5">
              {authMode === 'claim'
                ? 'Klaim 3 Jam Live Gratis'
                : authMode === 'register'
                ? 'Daftar Akun CloneHost'
                : 'Masuk ke Dashboard'}
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              {authMode === 'claim'
                ? 'Coba live TikTok, Shopee, & Sinkron Website Perusahaan tanpa kartu kredit.'
                : 'Kelola siaran langsung TikTok, Shopee, dan sinkronisasi website toko Anda.'}
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-3">
              {(authMode === 'claim' || authMode === 'register') && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Channel yang Digunakan
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['TikTok', 'Shopee', 'Website'] as LivePlatform[]).map((platform) => {
                        const selected = formData.platforms.includes(platform);
                        return (
                          <button
                            key={platform}
                            type="button"
                            onClick={() => togglePlatform(platform)}
                            className={`py-2 px-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                              selected
                                ? 'border-blue-600 bg-blue-50 text-blue-700'
                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            {platform === 'Website' ? 'Web Perusahaan' : `${platform} Live`}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nama Pemilik / Perusahaan <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: PT Batik Nusantara / Budi Santoso"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Username TikTok / Shopee Store <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: @tokobatik.id atau shopee.co.id/tokobatik"
                      value={formData.tiktokHandle}
                      onChange={(e) => setFormData({ ...formData, tiktokHandle: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                  </div>

                  {formData.platforms.includes('Website') && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        URL Website Perusahaan (untuk Sinkronisasi)
                      </label>
                      <input
                        type="text"
                        placeholder="https://perusahaananda.co.id"
                        value={formData.websiteUrl}
                        onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Nomor WhatsApp (Aktif)
                    </label>
                    <input
                      type="tel"
                      placeholder="Contoh: 08123456789"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Alamat Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="email.anda@gmail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kata Sandi
                </label>
                <input
                  type="password"
                  required={authMode === 'login'}
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-98 shadow-md shadow-blue-600/25 transition-all cursor-pointer mt-2"
              >
                {authMode === 'claim'
                  ? 'Klaim 3 Jam Sekarang'
                  : authMode === 'register'
                  ? 'Daftar Sekarang'
                  : 'Masuk'}
              </button>
            </form>

            {/* Auth Mode Switcher */}
            <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs text-slate-500">
                {authMode === 'login' ? (
                  <span>
                    Belum punya akun?{' '}
                    <button
                      type="button"
                      onClick={() => setAuthMode('claim')}
                      className="text-blue-600 font-bold hover:underline cursor-pointer"
                    >
                      Daftar 3 Jam Gratis
                    </button>
                  </span>
                ) : (
                  <span>
                    Sudah punya akun?{' '}
                    <button
                      type="button"
                      onClick={() => setAuthMode('login')}
                      className="text-blue-600 font-bold hover:underline cursor-pointer"
                    >
                      Masuk di sini
                    </button>
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
