export type Plan = {
  name: 'Free' | 'Starter' | 'Pro' | 'Business';
  price: number;
  credits: number;
  topUp: boolean;
  features: string[];
  stripePriceId: string;
};

export type CreditTopUp = {
  credits: number;
  price: number;
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  plan: Plan;
  credits: number;
};

export type UsageRecord = {
  id: string;
  type: 'search' | 'image' | 'research';
  query: string;
  creditsUsed: number;
  timestamp: Date;
};
