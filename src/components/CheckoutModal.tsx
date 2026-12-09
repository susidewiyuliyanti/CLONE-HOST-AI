import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Check, QrCode, CreditCard, ShieldCheck } from 'lucide-react';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setIsCheckoutOpen,
    selectedPlan,
    addUser,
    addLog,
    showToast
  } = useApp();

  const [userName, setUserName] = useState('');
  const [tiktokHandle, setTiktokHandle] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [email, setEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'qris' | 'bca' | 'mandiri'>('qris');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isCheckoutOpen || !selectedPlan) return null;

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName || !tiktokHandle || !email) {
      showToast('Harap lengkapi semua kolom.');
      return;
    }

    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsCheckoutOpen(false);

      const hours = selectedPlan.name === 'Starter' ? 30 : selectedPlan.name === 'UMKM' ? 100 : 999;
      const avatars = selectedPlan.name === 'Starter' ? 1 : selectedPlan.name === 'UMKM' ? 3 : 10;

      addUser({
        name: userName,
        email: email,
        phone: '08123456789',
        tiktokHandle: tiktokHandle.startsWith('@') || tiktokHandle.includes('.') ? tiktokHandle : `@${tiktokHandle}`,
        websiteUrl: websiteUrl || undefined,
        platforms: websiteUrl ? ['TikTok', 'Shopee', 'Website'] : ['TikTok', 'Shopee'],
        plan: selectedPlan.name as any,
        remainingHours: hours,
        totalHoursUsed: 0,
        avatarCount: avatars,
        streamKeyConfigured: true,
        status: 'active'
      });

      addLog(
        'plan_upgraded',
        `Aktivasi Langganan: ${userName} (${tiktokHandle}) berlangganan Paket ${selectedPlan.name} ${selectedPlan.price}`
      );

      showToast(`Paket ${selectedPlan.name} aktif! Selamat berjualan 24 jam.`);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden text-left">
        {/* Close */}
        <button
          onClick={() => setIsCheckoutOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-7">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs font-black uppercase tracking-wider bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
              Checkout Langganan
            </span>
          </div>

          <h3 className="text-xl font-bold text-slate-900 mb-1">
            Aktivasi Paket {selectedPlan.name}
          </h3>
          <p className="text-xs text-slate-500 mb-5">
            Sistem otomatis aktif dalam hitungan detik setelah konfirmasi.
          </p>

          {/* Plan Summary Box */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 mb-5 flex items-center justify-between">
            <div>
              <div className="font-bold text-sm text-slate-900">
                Paket {selectedPlan.name} AI Host
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {selectedPlan.features.slice(0, 2).join(' • ')}
              </div>
            </div>
            <div className="text-right">
              <div className="text-xl font-black text-blue-600">
                {selectedPlan.price}
              </div>
              <div className="text-[10px] text-slate-400 font-medium">
                {selectedPlan.period}
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleConfirm} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Lengkap
              </label>
              <input
                type="text"
                required
                placeholder="Nama Anda"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Akun TikTok / Shopee
                </label>
                <input
                  type="text"
                  required
                  placeholder="@tokosaya.id"
                  value={tiktokHandle}
                  onChange={(e) => setTiktokHandle(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="toko@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                URL Website Perusahaan (Opsional untuk Sinkronisasi Web)
              </label>
              <input
                type="text"
                placeholder="https://perusahaananda.co.id"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:border-blue-600"
              />
            </div>

            {/* Payment Method Selector */}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Pilih Metode Pembayaran
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('qris')}
                  className={`p-2.5 rounded-lg border text-xs font-bold flex flex-col items-center gap-1 cursor-pointer transition-all ${
                    paymentMethod === 'qris'
                      ? 'border-blue-600 bg-blue-50 text-blue-700 ring-1 ring-blue-600'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <QrCode className="w-5 h-5" />
                  <span>QRIS Instan</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('bca')}
                  className={`p-2.5 rounded-lg border text-xs font-bold flex flex-col items-center gap-1 cursor-pointer transition-all ${
                    paymentMethod === 'bca'
                      ? 'border-blue-600 bg-blue-50 text-blue-700 ring-1 ring-blue-600'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span>BCA VA</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('mandiri')}
                  className={`p-2.5 rounded-lg border text-xs font-bold flex flex-col items-center gap-1 cursor-pointer transition-all ${
                    paymentMethod === 'mandiri'
                      ? 'border-blue-600 bg-blue-50 text-blue-700 ring-1 ring-blue-600'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <CreditCard className="w-5 h-5" />
                  <span>Mandiri VA</span>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full mt-2 py-3 px-4 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 active:scale-98 shadow-md shadow-blue-600/25 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Memproses Transaksi Real-Time...</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Bayar & Aktifkan Paket ({selectedPlan.price})</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
