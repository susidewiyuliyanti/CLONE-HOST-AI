import { ContentConfig, User, LiveComment, ProductPin, ActivityLog } from '../types';

export const defaultContentConfig: ContentConfig = {
  branding: {
    brandName: 'CLONEHOST'
  },
  announcement: {
    enabled: true,
    badge: 'PROMO KHUSUS',
    text: 'Diskon 50% untuk 100 bisnis pertama minggu ini! Mendukung Live TikTok, Shopee & Sinkronisasi Website Perusahaan.'
  },
  hero: {
    badge: 'TikTok Live • Shopee Live • Sinkron Website Perusahaan',
    titlePart1: 'Live TikTok, Shopee & Web 24 Jam Pakai ',
    titleHighlight: 'Wajah Kamu.',
    titlePart2: ' Tanpa Capek.',
    subtitle: 'Host virtual 100% mirip kamu — wajah dan suara. Siaran otomatis di TikTok Live, Shopee Live, sekaligus tersinkron dengan website perusahaan untuk katalog, stok, dan checkout real-time.',
    ctaPrimaryText: 'DAPATKAN 3 JAM GRATIS',
    ctaSecondaryText: 'Lihat Cara Kerja',
    subnote: 'Tanpa kartu kredit • Support TikTok, Shopee & API/Embed Website Perusahaan',
    liveBadgeText: 'Sedang Live'
  },
  stats: [
    { id: '1', value: '24 Jam', label: 'Live Non-stop' },
    { id: '2', value: '3 Channel', label: 'TikTok, Shopee & Web' },
    { id: '3', value: 'Real-Time', label: 'Sinkron Stok & Katalog' },
    { id: '4', value: '3 Jam', label: 'Gratis Coba' }
  ],
  steps: [
    {
      id: '1',
      stepNumber: 1,
      title: '1. Upload Video',
      description: 'Rekam video selfie 1 menit untuk membentuk host wajah & suara naturalmu.',
      icon: 'video'
    },
    {
      id: '2',
      stepNumber: 2,
      title: '2. Hubungkan Channel & Web',
      description: 'Masukkan Stream Key TikTok / Shopee Live dan hubungkan API atau Embed Widget website perusahaan.',
      icon: 'link'
    },
    {
      id: '3',
      stepNumber: 3,
      title: '3. Mulai Live & Sinkronisasi',
      description: 'Tekan mulai, host langsung jualan serentak di TikTok, Shopee, dan website perusahaan.',
      icon: 'play'
    }
  ],
  features: [
    {
      id: '1',
      title: 'Clone Wajah & Suara Natural',
      description: 'Host virtual 100% mirip wajah dan suara aslimu, bergerak ekspresif serta meyakinkan penonton.',
      active: true,
      icon: 'face'
    },
    {
      id: '2',
      title: 'Multi-Platform TikTok & Shopee Live',
      description: 'Jalankan siaran langsung otomatis di TikTok Shop dan Shopee Live bersamaan dari satu dashboard.',
      active: true,
      icon: 'mic'
    },
    {
      id: '3',
      title: 'Sinkronisasi Website Perusahaan',
      description: 'Hubungkan katalog produk, harga, stok gudang, serta pasang Live Shopping Player langsung di website perusahaan Anda.',
      active: true,
      icon: 'globe'
    },
    {
      id: '4',
      title: 'Auto Jawab Komen & Pin Produk',
      description: 'Balas chat penonton TikTok, Shopee, dan website secara real-time sambil menyematkan produk keranjang otomatis.',
      active: true,
      icon: 'message'
    },
    {
      id: '5',
      title: 'Live 24 Jam Non-Stop',
      description: 'Jualan otomatis siang malam dengan sinkronisasi order langsung ke sistem toko dan website Anda.',
      active: true,
      icon: 'clock'
    }
  ],
  pricingPlans: [
    {
      id: 'starter',
      name: 'Starter',
      price: 'Rp299rb',
      period: '/bulan',
      isPopular: false,
      features: [
        '30 Jam Live / bulan',
        'TikTok Live atau Shopee Live',
        '1 Avatar Host',
        'Auto Jawab Komen',
        'Support via Email'
      ],
      buttonText: 'Pilih Starter',
      buttonVariant: 'outline'
    },
    {
      id: 'umkm',
      name: 'UMKM',
      price: 'Rp699rb',
      period: '/bulan',
      isPopular: true,
      popularTag: 'Paling Laku',
      features: [
        '100 Jam Live / bulan',
        'TikTok Live + Shopee Live',
        'Sinkronisasi Katalog Website',
        '3 Avatar Host',
        'Auto Pin Keranjang & Komen',
        'Priority Support'
      ],
      buttonText: 'Pilih UMKM',
      buttonVariant: 'solid'
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 'Rp1.5jt',
      period: '/bulan',
      isPopular: false,
      features: [
        'Unlimited Jam Live',
        'TikTok + Shopee + Website Perusahaan',
        'Embed Live Player & Webhook API',
        '10 Avatar Host',
        'Multi-Toko & Multi-Domain',
        'Dedicated Support 24/7'
      ],
      buttonText: 'Pilih Pro',
      buttonVariant: 'outline'
    }
  ],
  faqs: [
    {
      id: '1',
      question: 'Apakah aman untuk akun TikTok dan Shopee saya?',
      answer: 'Sangat aman! CloneHost menggunakan koneksi resmi RTMP Stream Key standar TikTok Live Studio dan Shopee Live tanpa meminta password akun Anda, serta mematuhi panduan komunitas masing-masing platform.',
      order: 1
    },
    {
      id: '2',
      question: 'Bagaimana cara sinkronisasi dengan website perusahaan?',
      answer: 'Anda dapat menghubungkan website perusahaan (WordPress/WooCommerce, Shopify, Laravel, Next.js, atau web custom) melalui Webhook/REST API untuk sinkronisasi katalog, harga, dan stok real-time, serta menempelkan 1 baris kode Embed Live Player agar pengunjung web bisa langsung menonton dan checkout.',
      order: 2
    },
    {
      id: '3',
      question: 'Apakah bisa live di TikTok, Shopee, dan Website bersamaan?',
      answer: 'Bisa! Melalui sistem multi-stream cloud kami, satu kali pengaturan siaran dapat dipancarkan serentak ke TikTok Live, Shopee Live, dan halaman live shopping di website perusahaan Anda.',
      order: 3
    },
    {
      id: '4',
      question: 'Bagaimana cara klaim 3 jam gratis dan apakah butuh PC khusus?',
      answer: 'Klik tombol "Dapatkan 3 Jam Gratis", masukkan akun toko atau domain website Anda. Semua proses berjalan 100% di cloud sehingga tidak membutuhkan PC spek tinggi dan bisa dikontrol langsung dari HP atau browser.',
      order: 4
    }
  ],
  ctaBanner: {
    title: 'Siap Jualan Otomatis di Semua Channel?',
    subtitle: 'Ribuan UMKM dan brand telah menjalankan live TikTok, Shopee, dan sinkronisasi website perusahaan secara otomatis. Sekarang giliran kamu.',
    buttonText: 'Klaim 3 Jam Gratis Sekarang'
  },
  footer: {
    copyright: '© 2025 CLONEHOST. Dibuat untuk UMKM & Perusahaan Indonesia',
    brandTagline: 'Platform Live Commerce TikTok, Shopee & Website Perusahaan #1 di Indonesia'
  }
};

export const defaultUsers: User[] = [
  {
    id: 'usr-1',
    name: 'Budi Santoso',
    email: 'budi.santoso@gmail.com',
    phone: '081289123456',
    tiktokHandle: '@batiknusantara.id',
    shopeeHandle: 'shopee.co.id/batiknusantara',
    websiteUrl: 'https://batiknusantara.co.id',
    platforms: ['TikTok', 'Shopee', 'Website'],
    plan: 'UMKM',
    remainingHours: 78,
    totalHoursUsed: 22,
    avatarCount: 2,
    status: 'live',
    registeredAt: '2025-01-14 10:20',
    lastActive: 'Sedang Live sekarang',
    streamKeyConfigured: true
  },
  {
    id: 'usr-2',
    name: 'Siti Rahmawati',
    email: 'siti.hijabstyle@yahoo.com',
    phone: '085712349876',
    tiktokHandle: '@hijabcantik.official',
    shopeeHandle: 'shopee.co.id/hijabcantikofficial',
    websiteUrl: 'https://hijabcantik.com',
    platforms: ['TikTok', 'Shopee', 'Website'],
    plan: 'Pro',
    remainingHours: 999,
    totalHoursUsed: 145,
    avatarCount: 5,
    status: 'live',
    registeredAt: '2025-01-08 14:15',
    lastActive: 'Sedang Live sekarang',
    streamKeyConfigured: true
  },
  {
    id: 'usr-3',
    name: 'Hendrik Pratama',
    email: 'hendrik.sneakers@gmail.com',
    phone: '087890123444',
    tiktokHandle: '@hypekicks.jkt',
    shopeeHandle: 'shopee.co.id/hypekicksjkt',
    platforms: ['TikTok', 'Shopee'],
    plan: 'Starter',
    remainingHours: 12,
    totalHoursUsed: 18,
    avatarCount: 1,
    status: 'active',
    registeredAt: '2025-01-20 09:00',
    lastActive: '2 jam lalu',
    streamKeyConfigured: true
  },
  {
    id: 'usr-4',
    name: 'Dewi Lestari',
    email: 'dewi.glowskin@gmail.com',
    phone: '082134567890',
    tiktokHandle: '@glowskin.herbal',
    shopeeHandle: 'shopee.co.id/glowskinherbal',
    websiteUrl: 'https://glowskinherbal.id',
    platforms: ['TikTok', 'Website'],
    plan: 'UMKM',
    remainingHours: 91,
    totalHoursUsed: 9,
    avatarCount: 3,
    status: 'active',
    registeredAt: '2025-01-22 16:45',
    lastActive: '30 menit lalu',
    streamKeyConfigured: true
  },
  {
    id: 'usr-5',
    name: 'Rizky Alamsyah',
    email: 'rizky.alamsyah@gmail.com',
    phone: '081399887766',
    tiktokHandle: '@elektronik.murah.id',
    platforms: ['TikTok', 'Shopee'],
    plan: 'Free Trial',
    remainingHours: 3,
    totalHoursUsed: 0,
    avatarCount: 1,
    status: 'active',
    registeredAt: '2025-01-24 11:30',
    lastActive: 'Baru saja',
    streamKeyConfigured: false
  },
  {
    id: 'usr-6',
    name: 'Agus Setiawan',
    email: 'agus.gadgetstore@gmail.com',
    phone: '081567891234',
    tiktokHandle: '@gadgetstore.id',
    platforms: ['TikTok'],
    plan: 'Free Trial',
    remainingHours: 0,
    totalHoursUsed: 3,
    avatarCount: 1,
    status: 'suspended',
    registeredAt: '2025-01-18 08:12',
    lastActive: '3 hari lalu',
    streamKeyConfigured: true
  }
];

export const defaultProducts: ProductPin[] = [
  {
    id: 'p1',
    number: 1,
    title: 'Kemeja Katun Linen Premium Oversize Pria/Wanita',
    price: 'Rp 89.000',
    originalPrice: 'Rp 149.000',
    soldCount: '2.4rb terjual',
    imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&auto=format&fit=crop&q=80',
    isPinned: true
  },
  {
    id: 'p2',
    number: 2,
    title: 'Pashmina Silk Plisket Premium Anti Kusut Mewah',
    price: 'Rp 45.000',
    originalPrice: 'Rp 75.000',
    soldCount: '10.1rb terjual',
    imageUrl: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300&auto=format&fit=crop&q=80',
    isPinned: false
  },
  {
    id: 'p3',
    number: 3,
    title: 'Serum Pencerah Wajah Niacinamide 10% Glowing Cepat',
    price: 'Rp 65.000',
    originalPrice: 'Rp 110.000',
    soldCount: '5.8rb terjual',
    imageUrl: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=300&auto=format&fit=crop&q=80',
    isPinned: false
  }
];

export const defaultComments: LiveComment[] = [
  {
    id: 'c1',
    username: 'rahma_beauty99',
    avatarColor: 'bg-rose-500',
    message: 'Kak bahan kemeja yang nomer 1 tebel dan adem ga?',
    timestamp: '19:42',
    repliedByAI: true,
    replyText: 'Halo kak @rahma_beauty99! Bahan kemeja nomor 1 katun linen 100% adem banget kak, menyerap keringat dan tidak menerawang ya kak!'
  },
  {
    id: 'c2',
    username: 'dimas_fashion',
    avatarColor: 'bg-sky-500',
    message: 'Bisa COD ke Jawa Tengah kak?',
    timestamp: '19:43',
    repliedByAI: true,
    replyText: 'Bisa banget kak Dimas! Seluruh Indonesia support COD & gratis ongkir ekstra di keranjang kuning ya kak!'
  },
  {
    id: 'c3',
    username: 'anisa_store',
    avatarColor: 'bg-emerald-500',
    message: 'Spill keranjang 2 warna olive dong kak',
    timestamp: '19:43',
    repliedByAI: true,
    replyText: 'Siap kak Anisa! Keranjang nomor 2 pashmina silk warna olive langsung saya pin sekarang ya kak, cek layar!'
  }
];

export const defaultLogs: ActivityLog[] = [
  {
    id: 'l1',
    type: 'live_started',
    message: 'AI Host aktif pada akun @batiknusantara.id (Room ID: #tk-88231)',
    timestamp: 'Baru saja'
  },
  {
    id: 'l2',
    type: 'comment_answered',
    message: 'AI Host membalas otomatis komentar pertanyaan produk #1 dari @rahma_beauty99',
    timestamp: '1 menit lalu'
  },
  {
    id: 'l3',
    type: 'user_registered',
    message: 'Pengguna baru mendaftar paket Free Trial: Rizky Alamsyah (@elektronik.murah.id)',
    timestamp: '14 menit lalu'
  },
  {
    id: 'l4',
    type: 'plan_upgraded',
    message: 'Upgrade paket: Siti Rahmawati berhasil aktivasi Paket Pro (10 Avatar)',
    timestamp: '1 jam lalu'
  }
];
