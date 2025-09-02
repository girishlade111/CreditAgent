"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { User, Plan, UsageRecord } from '@/lib/types';
import { PLANS, CREDIT_USAGE } from '@/lib/constants';

interface UserContextType {
  user: User | null;
  usageHistory: UsageRecord[];
  deductCredits: (type: keyof typeof CREDIT_USAGE, query: string) => boolean;
  // In a real app, you'd have functions like:
  // login: (email, password) => Promise<void>;
  // logout: () => void;
  // upgradePlan: (plan: Plan) => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const mockUser: User = {
  id: 'user_123',
  name: 'Demo User',
  email: 'demo@creditagent.com',
  plan: PLANS[0],
  credits: 20,
};

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(mockUser);
  const [usageHistory, setUsageHistory] = useState<UsageRecord[]>([]);

  const deductCredits = (type: keyof typeof CREDIT_USAGE, query: string): boolean => {
    if (!user) return false;

    const cost = CREDIT_USAGE[type];
    if (user.credits < cost) {
      return false;
    }

    const newCredits = user.credits - cost;
    setUser({ ...user, credits: newCredits });

    const newRecord: UsageRecord = {
      id: `usage_${Date.now()}`,
      type: type === 'IMAGE_GENERATION' ? 'image' : type === 'NORMAL_SEARCH' ? 'search' : 'research',
      query,
      creditsUsed: cost,
      timestamp: new Date(),
    };
    setUsageHistory(prev => [newRecord, ...prev]);

    return true;
  };

  const value = { user, usageHistory, deductCredits };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
