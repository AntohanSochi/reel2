import type { AdminStats, FaqItem, PricingData, Product, ReferralData, User } from '../types';
import { PRODUCTS_DATA } from '../constants/products';
import dayjs from 'dayjs';

// --- MOCK DATA ---

const MOCK_USER: User = {
  id: 'usr_12345',
  tgUser: {
    id: 123456789,
    first_name: 'John',
    last_name: 'Doe',
    username: 'johndoe',
    language_code: 'en',
    photo_url: 'https://picsum.photos/200'
  },
  role: 'admin', // or 'user'
  plan: 'Pro',
  generationsLeft: 87,
  subscriptionEnds: dayjs().add(15, 'day').toISOString(),
};

const MOCK_PRICING: PricingData = {
    subscriptions: [
        { id: 'free', name: 'Free', price: 0, features: ['5 Generations', 'Basic Access', 'Community Support'] },
        { id: 'standard', name: 'Standard', price: 499, features: ['100 Generations/mo', 'All Products', 'Priority Support'] },
        { id: 'pro', name: 'Pro', price: 999, features: ['500 Generations/mo', 'Early Access', 'API Access'] },
        { id: 'business', name: 'Business', price: 2499, features: ['Unlimited Generations', 'Team Accounts', 'Dedicated Manager'] },
    ],
    packages: [
        { id: 'pack_10', name: '10 Generations', price: 149, generations: 10 },
        { id: 'pack_50', name: '50 Generations', price: 599, generations: 50 },
        { id: 'pack_100', name: '100 Generations', price: 999, generations: 100 },
    ]
};

const MOCK_REFERRAL: ReferralData = {
    code: 'REF123XYZ',
    link: `${(import.meta.env?.VITE_REF_BASE) || 'https://t.me/yourbot?start='}REF123XYZ`,
    invitedCount: 42,
    earnings: 1337
};

const MOCK_FAQ: FaqItem[] = [
    { id: 'faq1', question: 'How does the generation process work?', answer: 'Our AI analyzes your input and leverages advanced models to create unique content tailored to your request. Just fill in the fields and let the magic happen!' },
    { id: 'faq2', question: 'Can I use this for commercial purposes?', answer: 'Yes, all content generated under a paid plan is yours to use for any commercial projects without attribution.' },
    { id: 'faq3', question: 'What happens if I run out of generations?', answer: 'You can easily purchase a one-time package of generations or upgrade your subscription for a higher monthly limit.' },
    { id: 'faq4', question: 'How do I cancel my subscription?', answer: 'You can manage your subscription directly through the platform where you made the purchase, like Boosty or Telegram Stars.' },
    { id: 'faq5', question: 'Is my data safe?', answer: 'Absolutely. We prioritize your privacy and security. Your inputs are used solely for generation and are not stored long-term or used for training.' },
    { id: 'faq6', question: 'Do you offer a free trial?', answer: 'Every new user starts on our Free plan, which includes a complimentary set of generations for you to try out our service.' },
];

const MOCK_ADMIN_STATS: AdminStats = {
    totalUsers: 12456,
    monthlyRevenue: 7890,
    activeSubscriptions: 890,
    generationsToday: 3451,
    systemStatus: {
        frontendVersion: '1.2.3',
        apiVersion: 'v2.1.0',
        apiPing: 42,
        errors24h: 3,
    },
    recentGenerations: Array(10).fill(0).map((_, i) => ({
        id: `gen_${i}`,
        product: PRODUCTS_DATA[i % PRODUCTS_DATA.length].name,
        prompt: "A neon hologram of a cat...",
        result: "In a city of chrome and circuits, a holographic feline named Jax purred...",
        createdAt: dayjs().subtract(i * 15, 'minute').toISOString(),
    }))
};


// --- API FUNCTIONS ---

// Simulate network delay
const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// A generic request function to handle headers and errors
async function request<T, >(method: string, path: string, body?: any): Promise<T> {
    console.log(`[API MOCK] ${method} ${path}`, body);
    await sleep(Math.random() * 800 + 200); // Simulate 200-1000ms latency

    // Mock API failures occasionally
    if (Math.random() < 0.05) { // 5% chance to fail
        console.error(`[API MOCK] Failed ${method} ${path}`);
        throw new Error("A simulated network error occurred.");
    }

    // This is where you would have your `fetch` call
    // const headers = new Headers({ 'Content-Type': 'application/json' });
    // const jwt = useAuthStore.getState().jwt;
    // if (jwt) {
    //     headers.append('Authorization', `Bearer ${jwt}`);
    // }
    // const response = await fetch(`${(import.meta.env?.VITE_API_BASE)}${path}`, {
    //     method,
    //     headers,
    //     body: body ? JSON.stringify(body) : undefined,
    // });
    // if (!response.ok) {
    //     throw new Error('Network response was not ok');
    // }
    // return response.json();
    return null as T; // Placeholder for real implementation
}

export const authTWA = async (initData: string): Promise<{ jwt: string; user: User }> => {
    await request('POST', '/twa/auth', { initData });
    console.log("Authenticating with TWA initData...");
    return { jwt: 'mock-jwt-string-12345', user: MOCK_USER };
};

export const getProducts = async (): Promise<Product[]> => {
    await request('GET', '/products');
    return PRODUCTS_DATA;
};

export const generate = async (productKey: string, formData: Record<string, string>): Promise<string> => {
    await request('POST', '/generate', { productKey, formData });
    return `This is a brilliantly generated result for "${productKey}" based on your input: ${JSON.stringify(formData)}. It's creative, engaging, and perfectly tailored to your needs. You can now share this masterpiece with your audience!`;
};

export const getPricing = async (): Promise<PricingData> => {
    await request('GET', '/pricing');
    return MOCK_PRICING;
};

export const orderPack = async (packId: string): Promise<{ redirect_url: string }> => {
    await request('POST', '/orders/pack', { packId });
    return { redirect_url: 'https://boosty.to/your_profile' };
};

export const getReferral = async (): Promise<ReferralData> => {
    await request('GET', '/referral');
    return MOCK_REFERRAL;
};

export const getFAQ = async (): Promise<FaqItem[]> => {
    await request('GET', '/support/faq');
    return MOCK_FAQ;
};

export const createTicket = async (subject: string, message: string): Promise<{ success: boolean }> => {
    await request('POST', '/support/ticket', { subject, message });
    return { success: true };
};

export const getAdminStats = async (): Promise<AdminStats> => {
    await request('GET', '/admin/stats');
    return MOCK_ADMIN_STATS;
};