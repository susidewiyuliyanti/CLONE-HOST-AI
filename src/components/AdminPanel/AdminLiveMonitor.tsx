import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Radio,
  Pin,
  MessageSquare,
  ShoppingBag,
  Volume2,
  Send,
  Plus,
  Activity,
  CheckCircle2,
  Globe,
  Copy
} from 'lucide-react';
import liveHostStudioImage from '../../assets/images/live_host_studio_1796799763897.jpg';
import { LivePlatform } from '../../types';

export const AdminLiveMonitor: React.FC = () => {
  const {
    products,
    pinProduct,
    addProduct,
    liveComments,
    addLiveComment,
    showToast
  } = useApp();

  const [activeMonitorChannel, setActiveMonitorChannel] = useState<LivePlatform>('TikTok');
  const [webSyncEnabled, setWebSyncEnabled] = useState(true);
  const [customComment, setCustomComment] = useState('');
  const [newProduct, setNewProduct] = useState({
    number: 4,
    title: '',
    price: '',
    originalPrice: '',
    soldCount: '0 terjual',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&auto=format&fit=crop&q=80'
  });
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);

  const pinned = products.find((p) => p.isPinned) || products[0];

  const handleTestChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customComment.trim()) return;
    addLiveComment('Admin (Test)', customComment.trim());
    setCustomComment('');
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.title || !newProduct.price) {
      showToast('Harap isi judul dan harga produk.');
      return;
    }
    addProduct(newProduct);
    setNewProduct({
      number: products.length + 2,
      title: '',
      price: '',
      originalPrice: '',
      soldCount: '0 terjual',
      imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&auto=format&fit=crop&q=80'
    });
    setIsAddProductOpen(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn text-left">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Radio className="w-6 h-6 text-emerald-600 animate-pulse" />
            <span>Monitor Live Multi-Platform & Sinkron Web</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Konsol pemantau siaran TikTok Live, Shopee Live, kontrol keranjang, dan sinkronisasi katalog website perusahaan.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['TikTok', 'Shopee', 'Website'] as LivePlatform[]).map((ch) => (
            <button
              key={ch}
              type="button"
              onClick={() => setActiveMonitorChannel(ch)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                activeMonitorChannel === ch
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {ch === 'Website' ? 'Website Perusahaan' : `${ch} Live`}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Simulated Stream Monitor */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>
                {activeMonitorChannel === 'TikTok'
                  ? 'Siaran TikTok Live Studio (Room #tk-88231)'
                  : activeMonitorChannel === 'Shopee'
                  ? 'Siaran Shopee Live Seller Center (Room #sp-44102)'
                  : 'Embed Live Commerce — batiknusantara.co.id'}
              </span>
            </h3>
            <span className="text-[10px] bg-red-600 text-white font-black px-2 py-0.5 rounded uppercase animate-pulse">
              LIVE ON-AIR
            </span>
          </div>

          {/* Video Preview Frame */}
          <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
            <img
              src={liveHostStudioImage}
              alt="Live Stream Feed"
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

            {/* Overlaid Stream Info */}
            <div className="absolute top-3 left-3 flex items-center gap-2 text-white text-xs font-bold">
              <div className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                <span>02:44:18 Berjalan</span>
              </div>
              <div className="bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10">
                1,429 Penonton
              </div>
            </div>

            {/* Bottom Current Pinned Product */}
            {pinned && (
              <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-md p-2.5 rounded-xl text-slate-900 flex items-center justify-between gap-3 shadow-lg border border-amber-400">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
                    <img src={pinned.imageUrl} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="text-xs font-bold truncate max-w-xs sm:max-w-sm">
                      #{pinned.number} {pinned.title}
                    </div>
                    <div className="text-xs font-extrabold text-red-600">
                      {pinned.price} <span className="text-[10px] text-slate-400 font-normal">({pinned.soldCount})</span>
                    </div>
                  </div>
                </div>
                <span className="text-[10px] font-black bg-amber-400 text-black px-2 py-1 rounded-md uppercase">
                  Sedang Dipin
                </span>
              </div>
            )}
          </div>

          {/* Real-time Server Telemetry */}
          <div className="grid grid-cols-3 gap-3 text-center text-xs">
            <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-700/60">
              <div className="text-slate-400 dark:text-slate-500 text-[10px] font-semibold">Output Channel</div>
              <div className="font-extrabold text-slate-800 dark:text-slate-200">
                {activeMonitorChannel === 'Website' ? 'Web Embed HLS' : `${activeMonitorChannel} RTMP`}
              </div>
            </div>
            <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-700/60">
              <div className="text-slate-400 dark:text-slate-500 text-[10px] font-semibold">Bitrate / FPS</div>
              <div className="font-extrabold text-slate-800 dark:text-slate-200">6,200 Kbps / 60 FPS</div>
            </div>
            <div className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-700/60">
              <div className="text-slate-400 dark:text-slate-500 text-[10px] font-semibold">Sinkron Stok Web</div>
              <div className="font-extrabold text-emerald-600 dark:text-emerald-400">Real-Time (120ms)</div>
            </div>
          </div>

          {/* Company Website Sync Integration Card */}
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span className="font-bold text-xs text-slate-900 dark:text-white">
                  Sinkronisasi Website Perusahaan (API & Embed Live)
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setWebSyncEnabled(!webSyncEnabled);
                  showToast(!webSyncEnabled ? 'Sinkronisasi website perusahaan diaktifkan.' : 'Sinkronisasi website dijeda.');
                }}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase cursor-pointer ${
                  webSyncEnabled
                    ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {webSyncEnabled ? 'Sinkron Aktif' : 'Dijeda'}
              </button>
            </div>
            <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-[11px] font-mono text-slate-700 dark:text-slate-300">
              <span className="truncate">
                {'<script src="https://cdn.clonehost.id/live-embed.js" data-sync="webhook"></script>'}
              </span>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText('<script src="https://cdn.clonehost.id/live-embed.js" data-sync="webhook"></script>');
                  showToast('Kode Embed Website Perusahaan berhasil disalin!');
                }}
                className="inline-flex items-center gap-1 px-2 py-1 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 font-sans font-bold text-[10px] flex-shrink-0 cursor-pointer"
              >
                <Copy className="w-3 h-3" />
                <span>Salin</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Keranjang Kuning + Auto Reply Controller */}
        <div className="lg:col-span-5 space-y-6">
          {/* Keranjang Kuning Controller */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <ShoppingBag className="w-4 h-4 text-amber-500" />
                <span>Kelola Pin Keranjang Kuning</span>
              </h3>
              <button
                onClick={() => setIsAddProductOpen(!isAddProductOpen)}
                className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Tambah Produk</span>
              </button>
            </div>

            {/* Add product form */}
            {isAddProductOpen && (
              <form onSubmit={handleCreateProduct} className="p-3 bg-amber-50/50 dark:bg-amber-950/20 rounded-xl border border-amber-200 dark:border-amber-800/50 text-xs space-y-2">
                <div className="font-bold text-amber-900 dark:text-amber-200">Tambah Produk Baru ke Keranjang:</div>
                <input
                  type="text"
                  placeholder="Nama Produk (misal: Gamis Rayon Viscose)"
                  value={newProduct.title}
                  onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Harga (Rp 89.000)"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                  <input
                    type="text"
                    placeholder="Harga Coret (Rp 129.000)"
                    value={newProduct.originalPrice}
                    onChange={(e) => setNewProduct({ ...newProduct, originalPrice: e.target.value })}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsAddProductOpen(false)}
                    className="px-2.5 py-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-semibold cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg cursor-pointer"
                  >
                    Simpan Produk
                  </button>
                </div>
              </form>
            )}

            {/* Product List with Pin toggle */}
            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {products.map((prod) => (
                <div
                  key={prod.id}
                  className={`p-2.5 rounded-xl border flex items-center justify-between gap-3 text-xs transition-colors ${
                    prod.isPinned
                      ? 'border-amber-400 bg-amber-50/40 dark:bg-amber-950/30'
                      : 'border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-6 h-6 rounded-md bg-amber-400 text-slate-950 font-extrabold flex items-center justify-center flex-shrink-0 text-[11px]">
                      #{prod.number}
                    </span>
                    <div className="truncate">
                      <div className="font-bold text-slate-900 dark:text-white truncate">{prod.title}</div>
                      <div className="text-[11px] text-red-600 dark:text-red-400 font-extrabold">{prod.price}</div>
                    </div>
                  </div>

                  <button
                    onClick={() => pinProduct(prod.id)}
                    className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-all cursor-pointer flex items-center gap-1 ${
                      prod.isPinned
                        ? 'bg-amber-400 text-slate-950 shadow-xs'
                        : 'bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <Pin className="w-3 h-3" />
                    <span>{prod.isPinned ? 'Terpin' : 'Pin Ini'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Test Live Comment & AI Auto-Reply Stream */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
              <MessageSquare className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>Simulasi Chat & Balasan AI Otomatis</span>
            </h3>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {liveComments.slice(-4).map((c) => (
                <div key={c.id} className="p-2.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-700/60 text-xs">
                  <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
                    <span>{c.username}</span>
                    <span className="text-[10px] text-slate-400 dark:text-slate-500">{c.timestamp}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 mt-0.5">{c.message}</p>
                  {c.repliedByAI && (
                    <div className="mt-1.5 p-2 bg-blue-50 dark:bg-blue-950/40 rounded-lg text-blue-900 dark:text-blue-200 font-medium text-[11px] border border-blue-100 dark:border-blue-900/50">
                      ⚡ AI Auto-Reply: "{c.replyText}"
                    </div>
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleTestChat} className="flex gap-2 pt-2">
              <input
                type="text"
                value={customComment}
                onChange={(e) => setCustomComment(e.target.value)}
                placeholder="Uji pertanyaan penonton baru..."
                className="flex-1 px-3 py-1.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-blue-600"
              />
              <button
                type="submit"
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Send className="w-3 h-3" />
                <span>Kirim</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
