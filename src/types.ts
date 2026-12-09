export type UserPlan = 'Free Trial' | 'Starter' | 'UMKM' | 'Pro';

export type UserStatus = 'active' | 'live' | 'suspended';

export type AdminTheme = 'light' | 'dark';

export type LivePlatform = 'TikTok' | 'Shopee' | 'Website';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  tiktokHandle: string;
  shopeeHandle?: string;
  websiteUrl?: string;
  platforms?: LivePlatform[];
  plan: UserPlan;
  remainingHours: number;
  totalHoursUsed: number;
  avatarCount: number;
  status: UserStatus;
  registeredAt: string;
  lastActive: string;
  streamKeyConfigured: boolean;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface StepItem {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  icon: 'video' | 'link' | 'play';
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  active: boolean;
  icon: 'face' | 'mic' | 'message' | 'pin' | 'clock' | 'globe';
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  period: string;
  isPopular?: boolean;
  popularTag?: string;
  features: string[];
  buttonText: string;
  buttonVariant: 'outline' | 'solid';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  order: number;
}

export interface ContentConfig {
  branding: {
    brandName: string;
  };
  announcement: {
    enabled: boolean;
    text: string;
    badge: string;
  };
  hero: {
    badge: string;
    titlePart1: string;
    titleHighlight: string;
    titlePart2: string;
    subtitle: string;
    ctaPrimaryText: string;
    ctaSecondaryText: string;
    subnote: string;
    liveBadgeText: string;
  };
  stats: StatItem[];
  steps: StepItem[];
  features: FeatureItem[];
  pricingPlans: PricingPlan[];
  faqs: FaqItem[];
  ctaBanner: {
    title: string;
    subtitle: string;
    buttonText: string;
  };
  footer: {
    copyright: string;
    brandTagline: string;
  };
}

export interface LiveComment {
  id: string;
  username: string;
  avatarColor: string;
  message: string;
  timestamp: string;
  repliedByAI: boolean;
  replyText?: string;
}

export interface ProductPin {
  id: string;
  number: number;
  title: string;
  price: string;
  originalPrice: string;
  soldCount: string;
  imageUrl: string;
  isPinned: boolean;
}

export interface ActivityLog {
  id: string;
  type: 'user_registered' | 'live_started' | 'live_ended' | 'plan_upgraded' | 'comment_answered' | 'content_updated' | 'cs_inquiry';
  message: string;
  timestamp: string;
  details?: string;
}
