'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../store/authStore';
import { motion } from 'framer-motion';
import { 
  ArrowRight, 
  Users, 
  CreditCard, 
  TrendingUp, 
  Zap, 
  Shield, 
  Sparkles,
  Rocket,
  Star,
  Target
} from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const features = [
    {
      icon: <Users className="w-8 h-8 text-neon-cyan" />,
      title: 'Referral System',
      description: 'Share your unique referral link and earn credits when friends join and make purchases.',
      gradient: 'from-neon-cyan to-neon-purple'
    },
    {
      icon: <CreditCard className="w-8 h-8 text-neon-pink" />,
      title: 'Credit Rewards',
      description: 'Earn 2 credits for your first purchase and 2 more when referred users make their first purchase.',
      gradient: 'from-neon-pink to-neon-orange'
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-neon-green" />,
      title: 'Track Progress',
      description: 'Monitor your referral performance with detailed analytics and real-time updates.',
      gradient: 'from-neon-green to-neon-cyan'
    }
  ];

  const stats = [
    { number: '10K+', label: 'Active Users', icon: <Users className="w-6 h-6" /> },
    { number: '50K+', label: 'Credits Earned', icon: <CreditCard className="w-6 h-6" /> },
    { number: '99.9%', label: 'Uptime', icon: <Shield className="w-6 h-6" /> },
    { number: '24/7', label: 'Support', icon: <Zap className="w-6 h-6" /> }
  ];

  return (
    <div className="min-h-screen matrix-bg relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-32 h-32 bg-neon-cyan/20 rounded-full blur-xl"
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-40 right-20 w-24 h-24 bg-neon-purple/20 rounded-full blur-xl"
          animate={{ 
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 0.8, 1]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 left-1/4 w-40 h-40 bg-neon-pink/15 rounded-full blur-2xl"
          animate={{ 
            x: [0, 120, 0],
            y: [0, -80, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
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
              className="flex space-x-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <button
                onClick={() => router.push('/login')}
                className="btn-glass"
              >
                Sign In
              </button>
              <button
                onClick={() => router.push('/register')}
                className="btn-primary"
              >
                Get Started
              </button>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <div className="inline-flex items-center px-4 py-2 bg-neon-cyan/10 border border-neon-cyan/30 rounded-full text-neon-cyan text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4 mr-2" />
              Referral & Credit System
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold mb-8 font-['Orbitron']"
          >
            <span className="text-gradient">Earn Credits</span>
            <br />
            <span className="text-white">Through Referrals</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-dark-300 mb-12 max-w-4xl mx-auto leading-relaxed"
          >
            Join our digital product platform and start earning credits by referring friends. 
            Both you and your referrals earn credits on their first purchase!
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center mb-16"
          >
            <button
              onClick={() => router.push('/register')}
              className="btn-primary text-lg px-10 py-4 flex items-center justify-center group"
            >
              <Rocket className="mr-3 w-6 h-6 group-hover:rotate-12 transition-transform" />
              Start Earning Credits
            </button>
            <button
              onClick={() => router.push('/login')}
              className="btn-glass text-lg px-10 py-4 flex items-center justify-center"
            >
              <Target className="mr-3 w-6 h-6" />
              Sign In
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 1 + index * 0.1 }}
                className="stat-card-neon text-center"
              >
                <div className="flex justify-center mb-3 text-neon-cyan">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gradient font-['Orbitron'] mb-2">
                  {stat.number}
                </div>
                <div className="text-dark-400 text-sm">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Features Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="grid md:grid-cols-3 gap-8 mb-20"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 + index * 0.2 }}
              className="card-glass text-center group hover:scale-105"
            >
              <div className="flex justify-center mb-6">
                <div className={`p-4 bg-gradient-to-br ${feature.gradient} rounded-2xl group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 font-['Orbitron']">
                {feature.title}
              </h3>
              <p className="text-dark-300 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="text-center"
        >
          <div className="card-glass max-w-4xl mx-auto relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/5 via-neon-purple/5 to-neon-pink/5"></div>
            <div className="relative z-10">
              <h2 className="text-4xl font-bold text-gradient mb-6 font-['Orbitron']">
                Ready to Start Earning?
              </h2>
              <p className="text-dark-300 mb-8 text-lg max-w-2xl mx-auto">
                Join thousands of users who are already earning credits through our referral system.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => router.push('/register')}
                  className="btn-primary text-lg px-8 py-4 flex items-center justify-center group"
                >
                  <Star className="mr-3 w-6 h-6 group-hover:rotate-12 transition-transform" />
                  Create Your Account
                </button>
                <button
                  onClick={() => router.push('/login')}
                  className="btn-outline text-lg px-8 py-4"
                >
                  Sign In
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
