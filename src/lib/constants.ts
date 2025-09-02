import type { Plan, CreditTopUp } from './types';

export const PLANS: Plan[] = [
  {
    name: 'Free',
    price: 0,
    credits: 20,
    topUp: false,
    features: ['20 credits', 'Normal search', 'Image generation'],
    stripePriceId: '',
  },
  {
    name: 'Starter',
    price: 499,
    credits: 30,
    topUp: true,
    features: ['30 credits', 'All Free features', 'Deep research', 'Top-up credits'],
    stripePriceId: 'price_starter_123', // Placeholder
  },
  {
    name: 'Pro',
    price: 999,
    credits: 60,
    topUp: true,
    features: ['60 credits', 'All Starter features', '10% discount on top-ups'],
    stripePriceId: 'price_pro_123', // Placeholder
  },
  {
    name: 'Business',
    price: 3000,
    credits: 200,
    topUp: true,
    features: ['200 credits', 'All Pro features', '20% discount on top-ups'],
    stripePriceId: 'price_business_123', // Placeholder
  },
];

export const CREDIT_PRICES: CreditTopUp[] = [
  { credits: 10, price: 149 },
  { credits: 20, price: 249 },
  { credits: 30, price: 349 },
  { credits: 50, price: 499 },
];

export const CREDIT_USAGE = {
  IMAGE_GENERATION: 1,
  NORMAL_SEARCH: 1,
  DEEP_RESEARCH: 5,
};
