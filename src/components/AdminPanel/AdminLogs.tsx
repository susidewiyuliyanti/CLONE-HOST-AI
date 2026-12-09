import React from 'react';
import { useApp } from '../../context/AppContext';
import { History, CheckCircle2, Radio, UserPlus, Zap, Headset } from 'lucide-react';

export const AdminLogs: React.FC = () => {
  const { logs, addLog, showToast } = useApp();

  const getLogIcon = (type: string) => {
    switch (type) {
      case 'user_registered':
        return <UserPlus className="w-4 h-4 text-emerald-600" />;
      case 'live_started':
      case 'live_ended':
        return <Radio className="w-4 h-4 text-blue-600" />;
      case 'plan_upgraded':
        return <Zap className="w-4 h-4 text-amber-500" />;
      case 'cs_inquiry':
        return <Headset className="w-4 h-4 text-indigo-600" />;
      default:
        return <CheckCircle2 className="w-4 h-4 text-purple-600" />;
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <History className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            <span>Log Aktivitas Sistem Real-Time</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Mencatat setiap pendaftaran akun, perubahan konten website, siaran langsung, dan interaksi AI host.
          </p>
        </div>

        <button
          onClick={() => {
            addLog('content_updated', 'Pembersihan cache aktivitas dan sinkronisasi berkala selesai.');
            showToast('Log disinkronkan.');
          }}
          className="px-3.5 py-2 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl transition-colors cursor-pointer self-start sm:self-auto"
        >
          Sinkronkan Log
        </button>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {logs.map((log) => (
            <div key={log.id} className="p-4 sm:p-5 flex items-start gap-3.5 hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                {getLogIcon(log.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    {log.type.replace('_', ' ')}
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                    {log.timestamp}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-semibold leading-relaxed">
                  {log.message}
                </p>
                {log.details && (
                  <div className="mt-1 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/80 p-2 rounded-lg border border-slate-100 dark:border-slate-700/80 font-mono">
                    {log.details}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
