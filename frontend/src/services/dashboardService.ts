import api from './api';
import { DashboardStats, RecentReferral, RecentPurchase } from '../store/dashboardStore';

export interface DashboardData {
  stats: DashboardStats;
  recentReferrals: RecentReferral[];
  recentPurchases: RecentPurchase[];
  referralLink: string;
}

export interface PurchaseData {
  productId: string;
  productName: string;
  amount: number;
}

export const dashboardService = {
  async getDashboardData(): Promise<DashboardData> {
    const response = await api.get('/user/dashboard');
    return response.data;
  },

  async getReferralLink(): Promise<{ referralLink: string }> {
    const response = await api.get('/user/referral-link');
    return response.data;
  },

  async makePurchase(data: PurchaseData): Promise<{
    message: string;
    purchase: {
      id: string;
      productName: string;
      amount: number;
      creditsEarned: number;
      isFirstPurchase: boolean;
      referralCreditsAwarded: boolean;
    };
  }> {
    const response = await api.post('/purchase', data);
    return response.data;
  },

  async getPurchaseHistory(): Promise<{ purchases: any[] }> {
    const response = await api.get('/purchase/history');
    return response.data;
  },
};
