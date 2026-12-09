import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  X,
  Heart,
  Share2,
  ShoppingBag,
  Send,
  Volume2,
  VolumeX,
  Flame,
  Radio,
  Globe
} from 'lucide-react';
import liveHostStudioImage from '../assets/images/live_host_studio_1796799763897.jpg';
import { LivePlatform } from '../types';

export const LiveSimulatorModal: React.FC = () => {
  const {
    isSimulatorOpen,
    setIsSimulatorOpen,
    liveComments,
    addLiveComment,
    products,
    pinProduct,
    showToast
  } = useApp();

  const [activeChannel, setActiveChannel] = useState<LivePlatform>('TikTok');
  const [inputComment, setInputComment] = useState('');
  const [likesCount, setLikesCount] = useState(12840);
  const [viewerCount, setViewerCount] = useState(1480);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(true);
  const [activeSpeechText, setActiveSpeechText] = useState('Selamat datang semuanya di live kita! Hari ini kemeja katun linen nomor 1 lagi diskon heboh, stok tersinkron langsung di TikTok, Shopee & Website!');
  const commentsEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll comments to bottom
  useEffect(() => {
    if (isSimulatorOpen && commentsEndRef.current) {
      commentsEndRef.current.scrollTop = commentsEndRef.current.scrollHeight;
    }
  }, [liveComments, isSimulatorOpen]);

  // Dynamic viewer count and hearts fluctuation
  useEffect(() => {
    if (!isSimulatorOpen) return;
    const interval = setInterval(() => {
      setViewerCount((v) => Math.max(1200, v + Math.floor(Math.random() * 21) - 10));
      setLikesCount((l) => l + Math.floor(Math.random() * 8) + 2);
    }, 2500);
    return () => clearInterval(interval);
  }, [isSimulatorOpen]);

  // Speaking state animation
  useEffect(() => {
    if (!isSimulatorOpen) return;
    const speechInterval = setInterval(() => {
      setIsSpeaking((s) => !s);
    }, 3000);
    return () => clearInterval(speechInterval);
  }, [isSimulatorOpen]);

  if (!isSimulatorOpen) return null;

  const currentPinnedProduct = products.find((p) => p.isPinned) || products[0];

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputComment.trim()) return;

    addLiveComment('Kamu (Penonton)', inputComment.trim());
    setActiveSpeechText(`Menjawab penanya baru: "Terima kasih sudah tanya ya kak! Langsung saya jelaskan..."`);
    setInputComment('');
  };

  const handleQuickQuestion = (q: string) => {
    addLiveComment('Kamu (Penonton)', q);
    setInputComment('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-700 flex flex-col md:flex-row h-[90vh] max-h-[780px]">
        {/* Close Button Top Right */}
        <button
          onClick={() => setIsSimulatorOpen(false)}
          className="absolute top-3 right-3 z-50 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors cursor-pointer border border-white/20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* LEFT / MOBILE STREAM PREVIEW */}
        <div className="relative flex-1 bg-slate-950 flex flex-col overflow-hidden">
          {/* Simulated Video Stream Background */}
          <div className="absolute inset-0 z-0">
            <img
              src={liveHostStudioImage}
              alt="Live Host Studio"
              className="w-full h-full object-cover opacity-75 filter contrast-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/60" />
          </div>

          {/* Top Live Header */}
          <div className="relative z-10 p-3 sm:p-4 flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full border-2 border-amber-400/80 overflow-hidden bg-gradient-to-tr from-amber-600 to-rose-600 flex items-center justify-center font-black text-xs text-white shadow-md">
                BN
              </div>
              <div className="leading-tight">
                <div className="font-bold text-xs flex items-center gap-1.5 flex-wrap">
                  <span>
                    {activeChannel === 'TikTok'
                      ? '@batiknusantara.id'
                      : activeChannel === 'Shopee'
                      ? 'shopee.co.id/batiknusantara'
                      : 'batiknusantara.co.id'}
                  </span>
                  <span
                    className={`text-white text-[9px] font-black px-1.5 py-0.2 rounded uppercase animate-pulse ${
                      activeChannel === 'Shopee'
                        ? 'bg-orange-600'
                        : activeChannel === 'Website'
                        ? 'bg-blue-600'
                        : 'bg-red-600'
                    }`}
                  >
                    {activeChannel === 'TikTok'
                      ? 'TIKTOK LIVE'
                      : activeChannel === 'Shopee'
                      ? 'SHOPEE LIVE'
                      : 'WEB LIVE SYNC'}
                  </span>
                </div>
                <div className="text-[10px] text-slate-300 flex items-center gap-1">
                  <span>{viewerCount.toLocaleString('id-ID')} penonton</span>
                  <span>•</span>
                  <span className="text-amber-300 flex items-center gap-0.5">
                    {activeChannel === 'Website' ? (
                      <>
                        <Globe className="w-2.5 h-2.5 text-blue-300" />
                        <span className="text-blue-200">Stok Web Sinkron</span>
                      </>
                    ) : (
                      <>
                        <Flame className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                        <span>Top UMKM #3</span>
                      </>
                    )}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pr-10 md:pr-2">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white/90 hover:text-white border border-white/10"
                title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
              </button>
            </div>
          </div>

          {/* Center Host Speaking Status */}
          <div className="relative z-10 my-auto px-4 text-center">
            {/* Pulsing Voice Waveform Indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-blue-500/40 text-blue-300 text-xs font-semibold mb-2">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span>
                {activeChannel === 'Website'
                  ? 'Live Widget Tersinkron Website Perusahaan'
                  : `Multi-Stream Aktif (${activeChannel} Live)`}
              </span>
            </div>

            {/* Current Speech Bubble */}
            <div className="max-w-xs sm:max-w-sm mx-auto bg-slate-900/80 backdrop-blur-md border border-slate-700/80 rounded-2xl p-3 text-xs text-white shadow-xl">
              <p className="font-medium italic leading-relaxed">
                "{activeSpeechText}"
              </p>
            </div>
          </div>

          {/* Bottom Pinned Product */}
          {currentPinnedProduct && (
            <div className="relative z-10 px-3 pb-2">
              <div
                className={`bg-white/95 backdrop-blur-md text-slate-900 rounded-xl p-2.5 flex items-center justify-between gap-3 shadow-2xl border ${
                  activeChannel === 'Shopee'
                    ? 'border-orange-400'
                    : activeChannel === 'Website'
                    ? 'border-blue-400'
                    : 'border-amber-300'
                }`}
              >
                <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-slate-100 flex-shrink-0">
                  <img
                    src={currentPinnedProduct.imageUrl}
                    alt={currentPinnedProduct.title}
                    className="w-full h-full object-cover"
                  />
                  <div
                    className={`absolute top-0 left-0 font-black text-[9px] px-1 rounded-br ${
                      activeChannel === 'Shopee'
                        ? 'bg-orange-500 text-white'
                        : activeChannel === 'Website'
                        ? 'bg-blue-600 text-white'
                        : 'bg-amber-500 text-slate-950'
                    }`}
                  >
                    #{currentPinnedProduct.number}
                  </div>
                </div>

                <div className="flex-1 min-w-0 text-left">
                  <h4 className="text-xs font-bold text-slate-900 truncate">
                    {currentPinnedProduct.title}
                  </h4>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-xs font-extrabold text-red-600">
                      {currentPinnedProduct.price}
                    </span>
                    <span className="text-[10px] line-through text-slate-400">
                      {currentPinnedProduct.originalPrice}
                    </span>
                    <span className="text-[10px] text-slate-500 font-medium">
                      {currentPinnedProduct.soldCount}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() =>
                    showToast(
                      activeChannel === 'Website'
                        ? `Produk #${currentPinnedProduct.number} ditambahkan ke keranjang website perusahaan!`
                        : `Simulasi checkout ${activeChannel} keranjang #${currentPinnedProduct.number} berhasil!`
                    )
                  }
                  className={`px-3 py-1.5 active:scale-95 text-xs font-extrabold rounded-lg shadow-xs flex-shrink-0 cursor-pointer ${
                    activeChannel === 'Shopee'
                      ? 'bg-orange-500 hover:bg-orange-600 text-white'
                      : activeChannel === 'Website'
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-amber-400 hover:bg-amber-500 text-slate-950'
                  }`}
                >
                  {activeChannel === 'Website' ? 'Checkout Web' : 'Beli'}
                </button>
              </div>
            </div>
          )}

          {/* Bottom Live Comments Overlay */}
          <div
            ref={commentsEndRef}
            className="relative z-10 px-3 pb-3 h-40 overflow-y-auto space-y-1.5 scrollbar-thin scrollbar-thumb-slate-700"
          >
            {liveComments.slice(-6).map((comment) => (
              <div key={comment.id} className="text-left text-xs leading-snug">
                <div className="inline-block bg-black/60 backdrop-blur-xs px-2.5 py-1 rounded-lg text-white">
                  <span className="font-bold text-blue-300 mr-1.5">{comment.username}:</span>
                  <span>{comment.message}</span>
                </div>

                {comment.repliedByAI && comment.replyText && (
                  <div className="mt-1 ml-3 inline-block bg-blue-900/80 backdrop-blur-xs border border-blue-500/40 px-2.5 py-1 rounded-lg text-blue-100">
                    <span className="font-bold text-amber-300 mr-1.5">⚡ AI Host:</span>
                    <span>{comment.replyText}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT / SIMULATOR CONTROL PANEL */}
        <div className="w-full md:w-80 bg-slate-900 p-4 sm:p-5 flex flex-col justify-between border-t md:border-t-0 md:border-l border-slate-800 text-left">
          <div>
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Radio className="w-4 h-4 text-blue-400" />
                <h3 className="text-sm font-bold text-white">
                  Uji Live Real-Time
                </h3>
              </div>
              <span className="text-[10px] font-bold bg-blue-900/60 text-blue-300 px-2 py-0.5 rounded">
                Simulasi Otomatis
              </span>
            </div>

            {/* Channel Switcher */}
            <div className="mb-4">
              <label className="text-xs font-semibold text-slate-400 block mb-2">
                Pilih Pratinjau Channel Live:
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {(['TikTok', 'Shopee', 'Website'] as LivePlatform[]).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setActiveChannel(ch)}
                    className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                      activeChannel === ch
                        ? ch === 'Shopee'
                          ? 'bg-orange-600 text-white border-orange-500'
                          : ch === 'Website'
                          ? 'bg-blue-600 text-white border-blue-500'
                          : 'bg-rose-600 text-white border-rose-500'
                        : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                    }`}
                  >
                    {ch === 'Website' ? 'Web Sync' : ch}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Test Comments */}
            <div className="mb-4">
              <label className="text-xs font-semibold text-slate-400 block mb-2">
                Kirim Komentar Coba ke Host ({activeChannel}):
              </label>
              <div className="grid grid-cols-1 gap-1.5">
                {[
                  'Bahan kemeja nomor 1 adem ga kak?',
                  'Bisa bayar COD ke Jakarta?',
                  'Spill keranjang kuning nomor 2 dong kak'
                ].map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleQuickQuestion(preset)}
                    className="text-left text-xs p-2 rounded-lg bg-slate-800 hover:bg-slate-700/80 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
                  >
                    💬 "{preset}"
                  </button>
                ))}
              </div>
            </div>

            {/* Switch Pinned Product */}
            <div className="mb-4">
              <label className="text-xs font-semibold text-slate-400 block mb-2">
                Ganti Pin Keranjang Kuning:
              </label>
              <div className="space-y-1.5 max-h-36 overflow-y-auto">
                {products.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => pinProduct(p.id)}
                    className={`w-full text-left p-2 rounded-lg text-xs flex items-center justify-between border transition-all cursor-pointer ${
                      p.isPinned
                        ? 'bg-amber-950/40 border-amber-500 text-amber-200 font-bold'
                        : 'bg-slate-800/60 border-slate-700 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span className="truncate">#{p.number} {p.title}</span>
                    {p.isPinned && (
                      <span className="text-[9px] bg-amber-500 text-black px-1.5 py-0.5 rounded font-black">
                        PINNED
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Send Custom Comment Input */}
          <div className="pt-3 border-t border-slate-800">
            <form onSubmit={handleSendComment} className="flex gap-2">
              <input
                type="text"
                value={inputComment}
                onChange={(e) => setInputComment(e.target.value)}
                placeholder="Ketik pertanyaan live..."
                className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl cursor-pointer"
                title="Kirim ke Host AI"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <p className="text-[10px] text-slate-500 mt-2 text-center">
              AI Host akan otomatis membalas komentar dalam 1-2 detik.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
