'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuthStore } from '../../store/authStore';
import { useDashboardStore } from '../../store/dashboardStore';
import { dashboardService } from '../../services/dashboardService';
import toast from 'react-hot-toast';
import { 
  LogOut, 
  Copy, 
  Share2, 
  Users, 
  UserCheck, 
  CreditCard, 
  ShoppingCart,
  TrendingUp,
  Gift,
  Calendar,
  Zap,
  Shield,
  Rocket,
  Star,
  Target,
  Sparkles,
  Activity,
  Brain,
  Network
} from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuthStore();
  const { 
    stats, 
    recentReferrals, 
    recentPurchases, 
    referralLink, 
    isLoading,
    setDashboardData,
    setLoading 
  } = useDashboardStore();
  
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [purchaseData, setPurchaseData] = useState({
    productName: '',
    amount: 0
  });

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    
    loadDashboardData();
  }, [isAuthenticated, router]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const data = await dashboardService.getDashboardData();
      setDashboardData(data);
    } catch (error: any) {
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const copyReferralLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      toast.success('Referral link copied to clipboard!');
    } catch (error) {
      toast.error('Failed to copy link');
    }
  };

  const shareReferralLink = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join me on ReferralSystem',
          text: 'Earn credits by joining through my referral link!',
          url: referralLink
        });
      } catch (error) {
        // User cancelled sharing
      }
    } else {
      copyReferralLink();
    }
  };

  const handlePurchase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!purchaseData.productName || purchaseData.amount <= 0) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      const result = await dashboardService.makePurchase({
        productId: `product_${Date.now()}`,
        productName: purchaseData.productName,
        amount: purchaseData.amount
      });
      
      toast.success(`Purchase successful! You earned ${result.purchase.creditsEarned} credits.`);
      setShowPurchaseModal(false);
      setPurchaseData({ productName: '', amount: 0 });
      loadDashboardData(); // Refresh dashboard data
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Purchase failed');
    }
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="min-h-screen matrix-bg relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-40 h-40 bg-neon-cyan/5 rounded-full blur-3xl"
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-40 right-20 w-32 h-32 bg-neon-purple/5 rounded-full blur-2xl"
          animate={{ 
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 0.8, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 left-1/4 w-48 h-48 bg-neon-pink/3 rounded-full blur-3xl"
          animate={{ 
            x: [0, 120, 0],
            y: [0, -80, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 glass-effect">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <motion.div 
              className="flex items-center"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-2xl flex items-center justify-center pulse-glow">
                <Rocket className="w-6 h-6 text-dark-950" />
              </div>
              <span className="ml-3 text-2xl font-bold text-gradient font-['Orbitron']">
                ReferralSystem
              </span>
            </motion.div>
            
            <motion.div 
              className="flex items-center space-x-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-right">
                <p className="text-sm font-medium text-white font-['Orbitron']">{user.name}</p>
                <div className="flex items-center space-x-2">
                  <Star className="w-4 h-4 text-neon-cyan" />
                  <p className="text-sm text-neon-cyan font-medium">{user.credits} credits</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="btn-glass flex items-center group"
              >
                <LogOut className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                Logout
              </button>
            </motion.div>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-2 h-2 bg-neon-cyan rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-neon-purple rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <div className="w-2 h-2 bg-neon-pink rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
          <h1 className="text-5xl font-bold text-white mb-4 font-['Orbitron']">
            Welcome back, <span className="text-gradient">{user.name}</span>!
          </h1>
          <p className="text-dark-300 text-xl">
            Track your referrals and manage your credits
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
        >
          <motion.div 
            className="stat-card-neon"
            whileHover={{ scale: 1.05, rotateY: 5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-4 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-2xl">
                  <Users className="w-8 h-8 text-dark-950" />
                </div>
                <div className="ml-6">
                  <p className="text-sm font-medium text-dark-300">Total Referred</p>
                  <p className="text-3xl font-bold text-gradient font-['Orbitron']">
                    {isLoading ? '...' : stats?.totalReferred || 0}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="w-3 h-3 bg-neon-cyan rounded-full animate-pulse"></div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="stat-card-neon"
            whileHover={{ scale: 1.05, rotateY: 5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-4 bg-gradient-to-br from-neon-green to-neon-cyan rounded-2xl">
                  <UserCheck className="w-8 h-8 text-dark-950" />
                </div>
                <div className="ml-6">
                  <p className="text-sm font-medium text-dark-300">Converted Users</p>
                  <p className="text-3xl font-bold text-gradient font-['Orbitron']">
                    {isLoading ? '...' : stats?.convertedReferred || 0}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="w-3 h-3 bg-neon-green rounded-full animate-pulse"></div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="stat-card-neon"
            whileHover={{ scale: 1.05, rotateY: 5 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="p-4 bg-gradient-to-br from-neon-purple to-neon-pink rounded-2xl">
                  <CreditCard className="w-8 h-8 text-dark-950" />
                </div>
                <div className="ml-6">
                  <p className="text-sm font-medium text-dark-300">Total Credits</p>
                  <p className="text-3xl font-bold text-gradient font-['Orbitron']">
                    {isLoading ? '...' : stats?.totalCredits || 0}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="w-3 h-3 bg-neon-purple rounded-full animate-pulse"></div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Referral Link Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="card-glass mb-12 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/5 via-neon-purple/5 to-neon-pink/5"></div>
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-6">
              <Network className="w-6 h-6 text-neon-cyan" />
              <h2 className="text-2xl font-bold text-white font-['Orbitron']">Your Referral Link</h2>
            </div>
            <div className="flex flex-col lg:flex-row gap-6">
              <div className="flex-1">
                <label className="block text-sm font-medium text-dark-300 mb-3">Your Referral Link</label>
                <input
                  type="text"
                  value={referralLink}
                  readOnly
                  className="input-field bg-dark-800/50 text-neon-cyan font-mono"
                />
              </div>
              <div className="flex gap-3">
                <motion.button
                  onClick={copyReferralLink}
                  className="btn-glass flex items-center group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Copy className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                  Copy
                </motion.button>
                <motion.button
                  onClick={shareReferralLink}
                  className="btn-primary flex items-center group"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Share2 className="w-4 h-4 mr-2 group-hover:rotate-12 transition-transform" />
                  Share
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 mb-12"
        >
          <motion.button
            onClick={() => setShowPurchaseModal(true)}
            className="btn-primary flex items-center justify-center text-lg py-4 group"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ShoppingCart className="w-6 h-6 mr-3 group-hover:rotate-12 transition-transform" />
            Simulate Purchase
          </motion.button>
        </motion.div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Referrals */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="card-glass"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Users className="w-6 h-6 text-neon-cyan" />
              <h3 className="text-xl font-bold text-white font-['Orbitron']">Recent Referrals</h3>
            </div>
            {isLoading ? (
              <div className="text-center py-12 text-dark-400">
                <div className="w-8 h-8 border-2 border-neon-cyan border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p>Loading...</p>
              </div>
            ) : recentReferrals.length === 0 ? (
              <div className="text-center py-12 text-dark-400">
                <div className="w-16 h-16 bg-neon-cyan/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Users className="w-8 h-8 text-neon-cyan" />
                </div>
                <p className="text-lg font-medium text-white mb-2">No referrals yet</p>
                <p className="text-sm">Share your referral link to start earning!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentReferrals.map((referral, index) => (
                  <motion.div 
                    key={referral._id} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-dark-800/30 backdrop-blur-sm border border-dark-600/50 rounded-xl hover:border-neon-cyan/30 transition-all duration-300"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-xl flex items-center justify-center">
                        <Users className="w-5 h-5 text-dark-950" />
                      </div>
                      <div>
                        <p className="font-medium text-white">{referral.referred.name}</p>
                        <p className="text-sm text-dark-400">{referral.referred.email}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        referral.status === 'converted' 
                          ? 'bg-neon-green/20 text-neon-green border border-neon-green/30' 
                          : 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30'
                      }`}>
                        {referral.status}
                      </span>
                      <p className="text-xs text-dark-400 mt-1">
                        {new Date(referral.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Recent Purchases */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0 }}
            className="card-glass"
          >
            <div className="flex items-center space-x-3 mb-6">
              <ShoppingCart className="w-6 h-6 text-neon-purple" />
              <h3 className="text-xl font-bold text-white font-['Orbitron']">Recent Purchases</h3>
            </div>
            {isLoading ? (
              <div className="text-center py-12 text-dark-400">
                <div className="w-8 h-8 border-2 border-neon-purple border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p>Loading...</p>
              </div>
            ) : recentPurchases.length === 0 ? (
              <div className="text-center py-12 text-dark-400">
                <div className="w-16 h-16 bg-neon-purple/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <ShoppingCart className="w-8 h-8 text-neon-purple" />
                </div>
                <p className="text-lg font-medium text-white mb-2">No purchases yet</p>
                <p className="text-sm">Make your first purchase to earn credits!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recentPurchases.map((purchase, index) => (
                  <motion.div 
                    key={purchase._id} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-dark-800/30 backdrop-blur-sm border border-dark-600/50 rounded-xl hover:border-neon-purple/30 transition-all duration-300"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-neon-purple to-neon-pink rounded-xl flex items-center justify-center">
                        <CreditCard className="w-5 h-5 text-dark-950" />
                      </div>
                      <div>
                        <p className="font-medium text-white">{purchase.productName}</p>
                        <p className="text-sm text-dark-400">${purchase.amount}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-neon-green">
                        <Gift className="w-4 h-4 mr-2" />
                        <span className="text-sm font-medium">+{purchase.creditsEarned} credits</span>
                      </div>
                      <p className="text-xs text-dark-400 mt-1">
                        {new Date(purchase.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </main>

      {/* Purchase Modal */}
      {showPurchaseModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="card-glass w-full max-w-md relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-neon-purple/5 to-neon-pink/5"></div>
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-6">
                <ShoppingCart className="w-6 h-6 text-neon-cyan" />
                <h3 className="text-xl font-bold text-white font-['Orbitron']">Simulate Purchase</h3>
              </div>
              <form onSubmit={handlePurchase} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-white mb-3">
                    Product Name
                  </label>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="e.g., Premium Course"
                    value={purchaseData.productName}
                    onChange={(e) => setPurchaseData(prev => ({ ...prev, productName: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-white mb-3">
                    Amount ($)
                  </label>
                  <input
                    type="number"
                    className="input-field"
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    value={purchaseData.amount}
                    onChange={(e) => setPurchaseData(prev => ({ ...prev, amount: parseFloat(e.target.value) || 0 }))}
                    required
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <motion.button
                    type="button"
                    onClick={() => setShowPurchaseModal(false)}
                    className="flex-1 btn-glass"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    type="submit"
                    className="flex-1 btn-primary"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="flex items-center justify-center">
                      <Zap className="w-4 h-4 mr-2" />
                      Purchase
                    </div>
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
