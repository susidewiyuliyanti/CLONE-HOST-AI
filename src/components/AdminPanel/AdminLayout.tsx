import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Users,
  FileEdit,
  Radio,
  History,
  ExternalLink,
  Sun,
  Moon
} from 'lucide-react';
import { AdminDashboard } from './AdminDashboard';
import { AdminUsers } from './AdminUsers';
import { AdminContent } from './AdminContent';
import { AdminLiveMonitor } from './AdminLiveMonitor';
import { AdminLogs } from './AdminLogs';

export const AdminLayout: React.FC = () => {
  const {
    content,
    adminTab,
    setAdminTab,
    setIsAdminMode,
    users,
    setIsSimulatorOpen,
    adminTheme,
    toggleAdminTheme
  } = useApp();

  const activeLiveCount = users.filter((u) => u.status === 'live').length;

  return (
    <div
      className={`min-h-screen ${
        adminTheme === 'dark'
          ? 'dark bg-slate-950 text-slate-100'
          : 'bg-slate-100 text-slate-900'
      } flex flex-col text-left transition-colors duration-200`}
    >
      {/* Top Admin Navigation Bar */}
      <header className="bg-slate-900 dark:bg-slate-950 text-white border-b border-slate-800 dark:border-slate-800/90 sticky top-0 z-40 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-base tracking-tight text-white">
                  {content.branding?.brandName || 'CLONEHOST'}
                </span>
                <span className="bg-blue-600/30 text-blue-400 border border-blue-500/40 text-[10px] font-black px-1.5 py-0.5 rounded tracking-wide uppercase">
                  Admin Panel
                </span>
              </div>
              <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Real-Time Sync Aktif • {activeLiveCount} Host Sedang Siaran</span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle Button (Light/Dark mode) */}
            <button
              onClick={toggleAdminTheme}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${
                adminTheme === 'dark'
                  ? 'bg-slate-800/90 hover:bg-slate-800 text-amber-300 border-slate-700 shadow-xs'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700'
              }`}
              title={
                adminTheme === 'dark'
                  ? 'Ganti ke Mode Terang (Light Mode)'
                  : 'Ganti ke Mode Gelap (Dark Mode - nyaman untuk shift/monitoring lama)'
              }
              aria-label="Toggle Theme Light/Dark"
            >
              {adminTheme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden sm:inline font-semibold">Mode Terang</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-indigo-300" />
                  <span className="hidden sm:inline font-semibold">Mode Gelap</span>
                </>
              )}
            </button>

            <button
              onClick={() => setIsSimulatorOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors cursor-pointer"
            >
              <Radio className="w-3.5 h-3.5 text-emerald-400" />
              <span>Simulasi Live Host</span>
            </button>

            <button
              onClick={() => setIsAdminMode(false)}
              className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/30 transition-all cursor-pointer"
            >
              <span>Lihat Website Publik</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Navigation Menu */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex space-x-1 sm:space-x-4 overflow-x-auto scrollbar-none border-t border-slate-800/80">
          <button
            onClick={() => setAdminTab('dashboard')}
            className={`py-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              adminTab === 'dashboard'
                ? 'border-blue-500 text-blue-400 bg-slate-800/50'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard Overview</span>
          </button>

          <button
            onClick={() => setAdminTab('users')}
            className={`py-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              adminTab === 'users'
                ? 'border-blue-500 text-blue-400 bg-slate-800/50'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Kelola Pengguna ({users.length})</span>
          </button>

          <button
            onClick={() => setAdminTab('content')}
            className={`py-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              adminTab === 'content'
                ? 'border-blue-500 text-blue-400 bg-slate-800/50'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileEdit className="w-4 h-4" />
            <span>Kelola Konten Website</span>
          </button>

          <button
            onClick={() => setAdminTab('live-monitor')}
            className={`py-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              adminTab === 'live-monitor'
                ? 'border-blue-500 text-blue-400 bg-slate-800/50'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Radio className="w-4 h-4" />
            <span>Monitor Live Host AI</span>
          </button>

          <button
            onClick={() => setAdminTab('logs')}
            className={`py-3 px-3 sm:px-4 text-xs sm:text-sm font-semibold flex items-center gap-2 border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              adminTab === 'logs'
                ? 'border-blue-500 text-blue-400 bg-slate-800/50'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Log Aktivitas Real-Time</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {adminTab === 'dashboard' && <AdminDashboard />}
        {adminTab === 'users' && <AdminUsers />}
        {adminTab === 'content' && <AdminContent />}
        {adminTab === 'live-monitor' && <AdminLiveMonitor />}
        {adminTab === 'logs' && <AdminLogs />}
      </main>
    </div>
  );
};
