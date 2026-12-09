import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  ContentConfig,
  User,
  LiveComment,
  ProductPin,
  ActivityLog,
  PricingPlan,
  UserPlan,
  UserStatus,
  AdminTheme
} from '../types';
import {
  defaultContentConfig,
  defaultUsers,
  defaultComments,
  defaultProducts,
  defaultLogs
} from '../data/defaultData';

interface AppContextType {
  content: ContentConfig;
  updateContent: (newConfig: ContentConfig) => void;
  updateHero: (heroData: Partial<ContentConfig['hero']>) => void;
  resetContent: () => void;

  users: User[];
  addUser: (userData: Omit<User, 'id' | 'registeredAt' | 'lastActive' | 'status'> & { status?: UserStatus }) => User;
  updateUser: (id: string, updates: Partial<User>) => void;
  deleteUser: (id: string) => void;

  logs: ActivityLog[];
  addLog: (type: ActivityLog['type'], message: string, details?: string) => void;

  liveComments: LiveComment[];
  addLiveComment: (username: string, message: string) => void;

  products: ProductPin[];
  pinProduct: (id: string) => void;
  addProduct: (product: Omit<ProductPin, 'id' | 'isPinned'>) => void;

  // View & Modals
  isAdminMode: boolean;
  setIsAdminMode: (val: boolean) => void;
  adminTab: 'dashboard' | 'users' | 'content' | 'live-monitor' | 'logs';
  setAdminTab: (tab: 'dashboard' | 'users' | 'content' | 'live-monitor' | 'logs') => void;
  adminTheme: AdminTheme;
  setAdminTheme: (theme: AdminTheme) => void;
  toggleAdminTheme: () => void;

  isSimulatorOpen: boolean;
  setIsSimulatorOpen: (open: boolean) => void;

  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  authMode: 'claim' | 'login' | 'register';
  setAuthMode: (mode: 'claim' | 'login' | 'register') => void;

  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  selectedPlan: PricingPlan | null;
  openCheckout: (plan: PricingPlan) => void;

  isCsOpen: boolean;
  setIsCsOpen: (open: boolean) => void;

  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const CONTENT_STORAGE_KEY = 'clonehost_content_v2';
const USERS_STORAGE_KEY = 'clonehost_ai_users_v1';
const LOGS_STORAGE_KEY = 'clonehost_ai_logs_v1';
const THEME_STORAGE_KEY = 'clonehost_ai_admin_theme_v1';

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Load content from localStorage or default
  const [content, setContent] = useState<ContentConfig>(() => {
    try {
      const saved = localStorage.getItem(CONTENT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const merged: ContentConfig = {
          ...defaultContentConfig,
          ...parsed,
          branding: {
            ...defaultContentConfig.branding,
            ...(parsed.branding || {}),
            brandName: (parsed.branding?.brandName || 'CLONEHOST').replace(/\s+AI$/i, '')
          },
          hero: {
            ...defaultContentConfig.hero,
            ...(parsed.hero || {}),
            badge: (parsed.hero?.badge || defaultContentConfig.hero.badge).replace(/✨\s*/g, '')
          }
        };
        return merged;
      }
    } catch {
      // fallback
    }
    return defaultContentConfig;
  });

  // Load users
  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem(USERS_STORAGE_KEY);
      if (saved) {
        const parsedUsers = JSON.parse(saved) as User[];
        return parsedUsers.map((u) => {
          const fallback = defaultUsers.find((d) => d.id === u.id);
          return {
            ...u,
            platforms: u.platforms || fallback?.platforms || ['TikTok'],
            shopeeHandle: u.shopeeHandle ?? fallback?.shopeeHandle,
            websiteUrl: u.websiteUrl ?? fallback?.websiteUrl
          };
        });
      }
    } catch {
      // fallback
    }
    return defaultUsers;
  });

  // Load logs
  const [logs, setLogs] = useState<ActivityLog[]>(() => {
    try {
      const saved = localStorage.getItem(LOGS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return defaultLogs;
  });

  const [liveComments, setLiveComments] = useState<LiveComment[]>(defaultComments);
  const [products, setProducts] = useState<ProductPin[]>(defaultProducts);

  // UI state (supports dedicated /admin route)
  const checkIsAdminRoute = () => {
    if (typeof window === 'undefined') return false;
    const path = window.location.pathname.toLowerCase();
    const hash = window.location.hash.toLowerCase();
    return path === '/admin' || path.startsWith('/admin/') || hash === '#admin' || hash.startsWith('#/admin');
  };

  const [isAdminMode, setIsAdminModeState] = useState<boolean>(checkIsAdminRoute);

  const setIsAdminMode = (val: boolean) => {
    setIsAdminModeState(val);
    if (typeof window !== 'undefined') {
      try {
        const targetPath = val ? '/admin' : '/';
        if (window.location.pathname !== targetPath) {
          window.history.pushState({}, '', targetPath);
        }
      } catch {
        // ignore history error in restricted environments
      }
    }
  };

  useEffect(() => {
    const handleRouteChange = () => {
      setIsAdminModeState(checkIsAdminRoute());
    };
    window.addEventListener('popstate', handleRouteChange);
    window.addEventListener('hashchange', handleRouteChange);
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
      window.removeEventListener('hashchange', handleRouteChange);
    };
  }, []);

  const [adminTab, setAdminTab] = useState<'dashboard' | 'users' | 'content' | 'live-monitor' | 'logs'>('dashboard');
  const [adminTheme, setAdminThemeState] = useState<AdminTheme>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // fallback
    }
    return 'light';
  });

  const setAdminTheme = (theme: AdminTheme) => {
    setAdminThemeState(theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore
    }
  };

  const toggleAdminTheme = () => {
    const nextTheme: AdminTheme = adminTheme === 'dark' ? 'light' : 'dark';
    setAdminTheme(nextTheme);
    showToast(
      nextTheme === 'dark'
        ? 'Mode Gelap diaktifkan (Nyaman untuk monitoring lama)'
        : 'Mode Terang diaktifkan'
    );
  };

  const [isSimulatorOpen, setIsSimulatorOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authMode, setAuthMode] = useState<'claim' | 'login' | 'register'>('claim');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [isCsOpen, setIsCsOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Toast helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Broadcast Channel for real-time synchronization between tabs/windows
  useEffect(() => {
    let channel: BroadcastChannel | null = null;
    try {
      channel = new BroadcastChannel('clonehost_realtime_sync');
      channel.onmessage = (event) => {
        if (event.data?.type === 'CONTENT_UPDATE') {
          setContent(event.data.payload);
        } else if (event.data?.type === 'USERS_UPDATE') {
          setUsers(event.data.payload);
        } else if (event.data?.type === 'LOGS_UPDATE') {
          setLogs(event.data.payload);
        }
      };
    } catch {
      // BroadcastChannel may not be available in some iframe sandbox modes
    }

    return () => {
      if (channel) channel.close();
    };
  }, []);

  const broadcast = (type: string, payload: unknown) => {
    try {
      const channel = new BroadcastChannel('clonehost_realtime_sync');
      channel.postMessage({ type, payload });
      channel.close();
    } catch {
      // ignore
    }
  };

  // Update full content
  const updateContent = (newConfig: ContentConfig) => {
    setContent(newConfig);
    try {
      localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(newConfig));
    } catch {
      // ignore
    }
    broadcast('CONTENT_UPDATE', newConfig);
    addLog('content_updated', 'Konten website diperbarui oleh Administrator');
    showToast('Konten website berhasil diperbarui secara real-time!');
  };

  // Update partial hero
  const updateHero = (heroData: Partial<ContentConfig['hero']>) => {
    const updated = {
      ...content,
      hero: {
        ...content.hero,
        ...heroData
      }
    };
    updateContent(updated);
  };

  // Reset content to default
  const resetContent = () => {
    setContent(defaultContentConfig);
    try {
      localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(defaultContentConfig));
    } catch {
      // ignore
    }
    broadcast('CONTENT_UPDATE', defaultContentConfig);
    showToast('Konten dikembalikan ke template awal.');
  };

  // Add Log
  const addLog = (type: ActivityLog['type'], message: string, details?: string) => {
    const newLog: ActivityLog = {
      id: 'log-' + Date.now(),
      type,
      message,
      timestamp: 'Baru saja',
      details
    };
    setLogs((prev) => {
      const updated = [newLog, ...prev.slice(0, 40)];
      try {
        localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      broadcast('LOGS_UPDATE', updated);
      return updated;
    });
  };

  // User CRUD
  const addUser = (userData: Omit<User, 'id' | 'registeredAt' | 'lastActive' | 'status'> & { status?: UserStatus }): User => {
    const newUser: User = {
      ...userData,
      id: 'usr-' + Date.now(),
      status: userData.status || 'active',
      registeredAt: new Date().toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' }),
      lastActive: 'Baru saja bergabung'
    };

    setUsers((prev) => {
      const updated = [newUser, ...prev];
      try {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      broadcast('USERS_UPDATE', updated);
      return updated;
    });

    addLog('user_registered', `Pengguna baru mendaftar: ${newUser.name} (${newUser.tiktokHandle || newUser.shopeeHandle || newUser.websiteUrl || '-'}) - Paket ${newUser.plan}`);
    showToast(`Akun ${newUser.name} berhasil dibuat!`);
    return newUser;
  };

  const updateUser = (id: string, updates: Partial<User>) => {
    setUsers((prev) => {
      const updated = prev.map((u) => (u.id === id ? { ...u, ...updates } : u));
      try {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      broadcast('USERS_UPDATE', updated);
      return updated;
    });
    showToast('Data pengguna berhasil diperbarui.');
  };

  const deleteUser = (id: string) => {
    setUsers((prev) => {
      const target = prev.find((u) => u.id === id);
      const updated = prev.filter((u) => u.id !== id);
      try {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      broadcast('USERS_UPDATE', updated);
      if (target) {
        addLog('content_updated', `Data pengguna ${target.name} dihapus.`);
      }
      return updated;
    });
    showToast('Pengguna berhasil dihapus.');
  };

  // Live Comments with automated AI responses
  const addLiveComment = (username: string, message: string) => {
    const commentId = 'c-' + Date.now();
    const colors = ['bg-rose-500', 'bg-sky-500', 'bg-emerald-500', 'bg-amber-500', 'bg-purple-500', 'bg-indigo-500'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newComment: LiveComment = {
      id: commentId,
      username,
      avatarColor: randomColor,
      message,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      repliedByAI: false
    };

    setLiveComments((prev) => [...prev, newComment]);

    // Automated host reply after 1.2s
    setTimeout(() => {
      let reply = `Halo kak @${username}! Terima kasih sudah mampir di live kita ya, produk di etalase live ready stock siap kirim!`;
      const lower = message.toLowerCase();

      if (lower.includes('bahan') || lower.includes('kain') || lower.includes('adem')) {
        reply = `Kak @${username}, bahannya adem banget katun premium grade A, gak nerawang dan super nyaman dipakai seharian! Langsung checkout dari etalase ya kak.`;
      } else if (lower.includes('cod') || lower.includes('bayar di tempat')) {
        reply = `Bisa banget COD kak @${username}! Tinggal pilih opsi bayar di tempat saat checkout via TikTok, Shopee, maupun Website ya!`;
      } else if (lower.includes('ongkir') || lower.includes('gratis')) {
        reply = `Klaim voucher diskon & gratis ongkir ekstra sekarang juga di keranjang live ya kak @${username}!`;
      } else if (lower.includes('spill') || lower.includes('warna') || lower.includes('size') || lower.includes('ukuran')) {
        reply = `Spill untuk kak @${username}! Ukuran all size fit to XL muat sampai BB 75kg ya kak, stok tersinkron otomatis di produk nomor 1!`;
      }

      setLiveComments((prev) =>
        prev.map((c) => (c.id === commentId ? { ...c, repliedByAI: true, replyText: reply } : c))
      );

      addLog('comment_answered', `Host Virtual membalas komentar penonton: @${username} ("${message.slice(0, 30)}...")`);
    }, 1200);
  };

  // Product pin toggle
  const pinProduct = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => ({
        ...p,
        isPinned: p.id === id
      }))
    );
    const pinned = products.find((p) => p.id === id);
    if (pinned) {
      addLog('live_started', `Host Virtual menyematkan pin Produk #${pinned.number}: ${pinned.title.slice(0, 35)}...`);
      showToast(`Produk #${pinned.number} berhasil disematkan ke layar live!`);
    }
  };

  const addProduct = (product: Omit<ProductPin, 'id' | 'isPinned'>) => {
    const newProd: ProductPin = {
      ...product,
      id: 'p-' + Date.now(),
      isPinned: false
    };
    setProducts((prev) => [...prev, newProd]);
    showToast(`Produk "${newProd.title}" ditambahkan ke etalase live.`);
  };

  const openCheckout = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setIsCheckoutOpen(true);
  };

  return (
    <AppContext.Provider
      value={{
        content,
        updateContent,
        updateHero,
        resetContent,
        users,
        addUser,
        updateUser,
        deleteUser,
        logs,
        addLog,
        liveComments,
        addLiveComment,
        products,
        pinProduct,
        addProduct,
        isAdminMode,
        setIsAdminMode,
        adminTab,
        setAdminTab,
        adminTheme,
        setAdminTheme,
        toggleAdminTheme,
        isSimulatorOpen,
        setIsSimulatorOpen,
        isAuthModalOpen,
        setIsAuthModalOpen,
        authMode,
        setAuthMode,
        isCheckoutOpen,
        setIsCheckoutOpen,
        selectedPlan,
        openCheckout,
        isCsOpen,
        setIsCsOpen,
        toastMessage,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
