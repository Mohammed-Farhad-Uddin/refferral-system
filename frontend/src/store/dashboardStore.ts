import { create } from 'zustand';

export interface DashboardStats {
  totalReferred: number;
  convertedReferred: number;
  totalCredits: number;
}

export interface RecentReferral {
  _id: string;
  referred: {
    _id: string;
    name: string;
    email: string;
    createdAt: string;
  };
  status: 'pending' | 'converted' | 'expired';
  createdAt: string;
}

export interface RecentPurchase {
  _id: string;
  productName: string;
  amount: number;
  creditsEarned: number;
  isFirstPurchase: boolean;
  referralCreditsAwarded: boolean;
  createdAt: string;
}

interface DashboardState {
  stats: DashboardStats | null;
  recentReferrals: RecentReferral[];
  recentPurchases: RecentPurchase[];
  referralLink: string;
  isLoading: boolean;
  setDashboardData: (data: {
    stats: DashboardStats;
    recentReferrals: RecentReferral[];
    recentPurchases: RecentPurchase[];
    referralLink: string;
  }) => void;
  setLoading: (loading: boolean) => void;
  clearDashboard: () => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  stats: null,
  recentReferrals: [],
  recentPurchases: [],
  referralLink: '',
  isLoading: false,
  
  setDashboardData: (data) => {
    set({
      stats: data.stats,
      recentReferrals: data.recentReferrals,
      recentPurchases: data.recentPurchases,
      referralLink: data.referralLink,
      isLoading: false,
    });
  },
  
  setLoading: (loading: boolean) => {
    set({ isLoading: loading });
  },
  
  clearDashboard: () => {
    set({
      stats: null,
      recentReferrals: [],
      recentPurchases: [],
      referralLink: '',
      isLoading: false,
    });
  },
}));
