// Fix: Manually define Vite client types to get correct typings for import.meta.env
// This is a workaround because the triple-slash directive was not resolving.
declare global {
  interface ImportMeta {
    readonly env: ImportMetaEnv;
  }
  interface ImportMetaEnv {
    readonly VITE_REF_BASE?: string;
    readonly VITE_BRAND_NAME?: string;
    readonly VITE_BOOSTY_SUB_URL?: string;
  }
}

export interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
  photo_url?: string;
}

export interface User {
  id: string;
  tgUser: TelegramUser;
  role: 'user' | 'admin';
  plan: string;
  generationsLeft: number;
  subscriptionEnds?: string;
}

export interface FormField {
  type: 'text' | 'select' | 'textarea';
  name: string;
  label: string;
  placeholder?: string;
  options?: string[];
  required?: boolean;
}

export interface Product {
  key: string;
  name: string;
  description: string;
  fields: FormField[];
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
}

export interface PackagePlan {
  id: string;
  name: string;
  price: number;
  generations: number;
}

export interface PricingData {
  subscriptions: SubscriptionPlan[];
  packages: PackagePlan[];
}

export interface ReferralData {
    code: string;
    link: string;
    invitedCount: number;
    earnings: number;
}

export interface FaqItem {
    id: string;
    question: string;
    answer: string;
}

export interface Generation {
    id: string;
    product: string;
    prompt: string;
    result: string;
    createdAt: string;
}

export interface AdminStats {
    totalUsers: number;
    monthlyRevenue: number;
    activeSubscriptions: number;
    generationsToday: number;
    systemStatus: {
        frontendVersion: string;
        apiVersion: string;
        apiPing: number;
        errors24h: number;
    };
    recentGenerations: Generation[];
}