import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Radio,
  Clock,
  TrendingUp,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Plus
} from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const {
    users,
    setAdminTab,
    setIsSimulatorOpen,
    logs,
    content
  } = useApp();

  const totalUsers = users.length;
  const liveUsers = users.filter((u) => u.status === 'live');
  const paidUsers = users.filter((u) => u.plan !== 'Free Trial').length;
  const totalHours = users.reduce((acc, u) => acc + u.totalHoursUsed, 0);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 rounded-2xl p-6 sm:p-7 text-white shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/30 border border-blue-400/40 text-blue-200 text-xs font-semibold mb-2">
            <Radio className="w-3.5 h-3.5 text-blue-300" />
            <span>Sistem Otomasi Live TikTok, Shopee & Website Perusahaan Aktif 24/7</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Selamat Datang di Admin Panel CloneHost
          </h2>
          <p className="text-sm text-blue-100/90 mt-1 max-w-2xl">
            Kelola konten website, data pengguna, siaran TikTok Live & Shopee Live, serta sinkronisasi website perusahaan secara real-time.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setAdminTab('users')}
            className="px-4 py-2.5 bg-white text-blue-700 hover:bg-blue-50 font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah User Baru</span>
          </button>
          <button
            onClick={() => setAdminTab('content')}
            className="px-4 py-2.5 bg-blue-600/80 hover:bg-blue-600 text-white font-bold text-xs rounded-xl border border-blue-400/30 transition-all cursor-pointer"
          >
            <span>Edit Konten Landing</span>
          </button>
        </div>
      </div>

      {/* 4 KPI Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {/* Card 1: Total Users */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Total Pengguna</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {totalUsers} <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 ml-1">UMKM</span>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-2 flex items-center justify-between">
            <span>{paidUsers} Berlangganan</span>
            <span>{totalUsers - paidUsers} Free Trial</span>
          </div>
        </div>

        {/* Card 2: Active Live Streams */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Host AI Sedang Live</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400 flex items-baseline gap-2">
            <span>{liveUsers.length}</span>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">Siaran Aktif</span>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-2 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
            <span>Streaming RTMP 1080p 60fps</span>
          </div>
        </div>

        {/* Card 3: Total Hours */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Jam Live Berjalan</span>
            <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            {totalHours + 324} <span className="text-xs font-bold text-purple-600 dark:text-purple-400 ml-1">Jam</span>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Rata-rata 18.4 jam/hari per toko
          </div>
        </div>

        {/* Card 4: Estimated GMV */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">Estimasi Omset Dibantu</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Rp 428<span className="text-xs font-bold text-slate-500 dark:text-slate-400">jt</span>
          </div>
          <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-2 flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+34.2% konversi keranjang kuning</span>
          </div>
        </div>
      </div>

      {/* 2-Column Section: Active Live Streamers + Realtime Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Live Streaming Hosts */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Radio className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Host AI yang Sedang Siaran Langsung</span>
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Avatar AI sedang berbicara, membalas komen, dan menyematkan produk di TikTok.
              </p>
            </div>
            <button
              onClick={() => setIsSimulatorOpen(true)}
              className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline cursor-pointer"
            >
              Buka Layar Simulator →
            </button>
          </div>

          <div className="space-y-3">
            {liveUsers.length === 0 ? (
              <div className="text-center py-8 text-slate-400 dark:text-slate-500 text-xs">
                Tidak ada host yang sedang live saat ini.
              </div>
            ) : (
              liveUsers.map((user) => (
                <div
                  key={user.id}
                  className="p-3.5 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3 hover:bg-slate-100/70 dark:hover:bg-slate-800 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-black text-xs flex items-center justify-center">
                        {user.name.slice(0, 2).toUpperCase()}
                      </div>
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-slate-800 rounded-full"></span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-sm text-slate-900 dark:text-white">{user.name}</span>
                        <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold">{user.tiktokHandle}</span>
                        <span className="bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-[10px] font-black px-1.5 py-0.2 rounded uppercase animate-pulse">
                          LIVE
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Channel: <strong className="text-slate-700 dark:text-slate-200">{(user.platforms || ['TikTok']).join(', ')}</strong> • Sisa Kuota: <strong className="text-slate-700 dark:text-slate-200">{user.remainingHours} Jam</strong>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-1 rounded-md border border-emerald-200 dark:border-emerald-800/60">
                      Auto Reply: ON
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Live Event Stream */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Log Aktivitas Real-Time
            </h3>
            <span className="text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-0.5 rounded">
              Otomatis
            </span>
          </div>

          <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
            {logs.slice(0, 6).map((log) => (
              <div key={log.id} className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 text-xs">
                <div className="flex items-center justify-between text-slate-400 dark:text-slate-500 text-[10px] mb-1">
                  <span className="font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                    {log.type.replace('_', ' ')}
                  </span>
                  <span>{log.timestamp}</span>
                </div>
                <p className="text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                  {log.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
