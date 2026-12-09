import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import {
  Headset,
  Send,
  X,
  RotateCcw,
  AlertCircle,
  RefreshCw,
  MessageSquareText,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

const QUICK_QUESTIONS = [
  'Berapa harga paket langganannya?',
  'Apakah bisa live TikTok & Shopee bersamaan?',
  'Bagaimana cara sinkronisasi website perusahaan?',
  'Bagaimana cara klaim 3 jam gratis?',
];

function renderFormattedLine(line: string, keyPrefix: string) {
  const parts = line.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-${idx}`} className="font-bold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={`${keyPrefix}-${idx}`}>{part}</React.Fragment>;
  });
}

function FormattedMessage({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 leading-relaxed">
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={idx} className="h-1" />;
        if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-1">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
              <span>{renderFormattedLine(trimmed.slice(2), `li-${idx}`)}</span>
            </div>
          );
        }
        return <p key={idx}>{renderFormattedLine(line, `p-${idx}`)}</p>;
      })}
    </div>
  );
}

export const CustomerServiceWidget: React.FC = () => {
  const { content, isCsOpen, setIsCsOpen, addLog } = useApp();
  const brandName = content.branding?.brandName || 'CLONEHOST';

  const createWelcomeMessage = (): ChatMessage => ({
    id: 'cs-welcome',
    role: 'model',
    text: `Halo! Selamat datang di layanan Customer Service **${brandName}**. Ada yang bisa kami bantu hari ini? Silakan tanya seputar live TikTok & Shopee, sinkronisasi dengan website perusahaan, paket harga, atau uji coba gratis 3 jam.`,
    timestamp: new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    }),
  });

  const [messages, setMessages] = useState<ChatMessage[]>([createWelcomeMessage()]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isCsOpen && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isCsOpen, errorMsg]);

  useEffect(() => {
    if (isCsOpen) {
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isCsOpen]);

  const sendMessage = async (textToSend: string, isRetry = false) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg(null);
    setLastFailedPrompt(null);

    const nowTime = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });

    let historyForApi = messages.filter((m) => m.id !== 'cs-welcome');

    if (!isRetry) {
      const userMsg: ChatMessage = {
        id: 'u-' + Date.now(),
        role: 'user',
        text: trimmed,
        timestamp: nowTime,
      };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
      addLog(
        'cs_inquiry',
        `Pelanggan menghubungi Customer Service: "${trimmed.slice(0, 60)}${trimmed.length > 60 ? '...' : ''}"`
      );
    } else {
      // On retry, remove the last user message from historyForApi so it isn't duplicated
      const lastMsg = historyForApi[historyForApi.length - 1];
      if (lastMsg && lastMsg.role === 'user' && lastMsg.text === trimmed) {
        historyForApi = historyForApi.slice(0, -1);
      }
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/customer-service/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historyForApi.map((m) => ({
            role: m.role,
            text: m.text,
          })),
          siteContent: {
            brandName: content.branding?.brandName,
            announcement: content.announcement,
            steps: content.steps,
            features: content.features,
            pricingPlans: content.pricingPlans,
            faqs: content.faqs,
          },
        }),
      });

      const rawText = await response.text();
      let data: { reply?: string; error?: string } = {};
      try {
        data = rawText ? JSON.parse(rawText) : {};
      } catch {
        data = {};
      }
      if (!response.ok || !data.reply) {
        throw new Error(
          data?.error ||
            'Gagal mendapatkan balasan dari Customer Service. Pastikan layanan API & GEMINI_API_KEY aktif.'
        );
      }

      const replyMsg: ChatMessage = {
        id: 'm-' + Date.now(),
        role: 'model',
        text: data.reply,
        timestamp: new Date().toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      };

      setMessages((prev) => [...prev, replyMsg]);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Terjadi gangguan jaringan saat menghubungi Customer Service.';
      setErrorMsg(msg);
      setLastFailedPrompt(trimmed);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleResetChat = () => {
    setMessages([createWelcomeMessage()]);
    setErrorMsg(null);
    setLastFailedPrompt(null);
  };

  if (!isCsOpen) {
    return (
      <div className="fixed bottom-5 right-5 z-50">
        <button
          id="open-customer-service-btn"
          onClick={() => setIsCsOpen(true)}
          className="group flex items-center gap-3 pl-3.5 pr-4 py-3 rounded-2xl bg-slate-900 hover:bg-blue-600 text-white shadow-2xl shadow-slate-900/30 border border-slate-700/80 hover:border-blue-500 transition-all duration-200 cursor-pointer active:scale-95"
          aria-label="Buka Customer Service"
        >
          <div className="relative w-10 h-10 rounded-xl bg-blue-600 group-hover:bg-white/20 flex items-center justify-center transition-colors">
            <Headset className="w-5 h-5 text-white" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-slate-900"></span>
            </span>
          </div>
          <div className="text-left leading-tight">
            <div className="text-xs sm:text-sm font-extrabold tracking-tight">
              Customer Service
            </div>
            <div className="text-[11px] text-slate-300 group-hover:text-blue-100 font-medium">
              Online 24/7 • Siap Membantu
            </div>
          </div>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 w-[calc(100vw-2rem)] sm:w-[400px] h-[540px] max-h-[82vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-fadeIn">
      {/* Chat Header */}
      <div className="bg-slate-900 text-white px-4 py-3.5 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-600/30">
            <Headset className="w-5 h-5 text-white" />
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-slate-900" />
          </div>
          <div className="text-left leading-tight">
            <h3 className="text-sm font-extrabold tracking-tight">
              Customer Service {brandName}
            </h3>
            <p className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
              <span>Aktif 24 Jam • Respon Instan</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={handleResetChat}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Mulai Percakapan Baru"
            aria-label="Reset Chat"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsCsOpen(false)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Tutup"
            aria-label="Tutup Customer Service"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Messages Container */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50 text-left"
      >
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-[13px] shadow-xs ${
                  isUser
                    ? 'bg-blue-600 text-white rounded-br-sm'
                    : 'bg-white text-slate-800 border border-slate-200/80 rounded-bl-sm'
                }`}
              >
                <FormattedMessage text={msg.text} />
              </div>
              <span className="text-[10px] text-slate-400 mt-1 px-1">
                {isUser ? 'Anda' : 'Customer Service'} • {msg.timestamp}
              </span>
            </div>
          );
        })}

        {/* Quick Suggestions (shown before user sends first message) */}
        {messages.length === 1 && !isLoading && (
          <div className="pt-2 space-y-2">
            <div className="text-[11px] font-bold text-slate-500 flex items-center gap-1.5">
              <MessageSquareText className="w-3.5 h-3.5 text-blue-600" />
              <span>Pertanyaan Populer:</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="text-left text-[11px] font-semibold px-3 py-1.5 rounded-xl bg-white hover:bg-blue-50 text-slate-700 hover:text-blue-700 border border-slate-200 hover:border-blue-300 transition-colors cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Typing Indicator */}
        {isLoading && (
          <div className="flex items-start">
            <div className="bg-white border border-slate-200/80 rounded-2xl rounded-bl-sm px-4 py-3 shadow-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.3s]" />
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.15s]" />
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" />
            </div>
          </div>
        )}

        {/* Error Display */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs space-y-2">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
            {lastFailedPrompt && (
              <button
                type="button"
                onClick={() => sendMessage(lastFailedPrompt, true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Coba Kirim Lagi</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
      >
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tulis pertanyaan atau kendala Anda..."
          disabled={isLoading}
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-600 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="w-10 h-10 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 text-white flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
          aria-label="Kirim Pesan"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
