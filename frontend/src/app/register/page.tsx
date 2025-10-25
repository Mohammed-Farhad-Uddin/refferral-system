'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuthStore } from '../../store/authStore';
import { authService } from '../../services/authService';
import toast from 'react-hot-toast';
import { 
  ArrowLeft, 
  User, 
  Mail, 
  Lock, 
  Gift, 
  Eye, 
  EyeOff, 
  Sparkles, 
  Rocket, 
  Shield, 
  Zap,
  Star,
  Target
} from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, isAuthenticated } = useAuthStore();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    referralCode: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
    
    // Get referral code from URL
    const referralCode = searchParams.get('r');
    if (referralCode) {
      setFormData(prev => ({ ...prev, referralCode }));
    }
  }, [isAuthenticated, router, searchParams]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Encryption keys do not match');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Encryption key must be at least 6 characters long');
      return;
    }

    setIsLoading(true);
    
    try {
      const { token, user } = await authService.register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        referralCode: formData.referralCode || undefined
      });
      
      login(user, token);
      toast.success('Neural network initialized successfully!');
      router.push('/dashboard');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Initialization failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen matrix-bg relative overflow-hidden flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 left-10 w-40 h-40 bg-neon-cyan/10 rounded-full blur-2xl"
          animate={{ 
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-40 right-20 w-32 h-32 bg-neon-purple/10 rounded-full blur-xl"
          animate={{ 
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 0.8, 1]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 left-1/4 w-48 h-48 bg-neon-pink/5 rounded-full blur-3xl"
          animate={{ 
            x: [0, 120, 0],
            y: [0, -80, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 max-w-md w-full space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <button
            onClick={() => router.push('/')}
            className="inline-flex items-center text-neon-cyan hover:text-neon-cyan/80 mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>
          
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-20 h-20 bg-gradient-to-br from-neon-cyan to-neon-purple rounded-3xl flex items-center justify-center mx-auto mb-6 pulse-glow"
          >
            <Rocket className="w-8 h-8 text-dark-950" />
          </motion.div>
          
          <h2 className="text-4xl font-bold text-white mb-2 font-['Orbitron']">
            Create your account
          </h2>
          <p className="text-dark-300 text-lg">
            Start earning credits through referrals
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="card-glass space-y-6 relative overflow-hidden"
        >
          {/* Glass effect overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/5 via-neon-purple/5 to-neon-pink/5"></div>
          
          <div className="relative z-10">
            {formData.referralCode && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-r from-neon-green/10 to-neon-cyan/10 border border-neon-green/30 rounded-xl p-4 mb-6"
              >
                <div className="flex items-center">
                  <Gift className="w-5 h-5 text-neon-green mr-3" />
                  <span className="text-neon-green text-sm font-medium">
                    You were referred by someone! You'll both earn credits on your first purchase.
                  </span>
                </div>
              </motion.div>
            )}

            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center space-x-2 px-4 py-2 bg-neon-purple/10 border border-neon-purple/30 rounded-full">
                <Sparkles className="w-4 h-4 text-neon-purple" />
                <span className="text-neon-purple text-sm font-medium">Account Registration</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-white mb-3">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neon-cyan" />
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="input-field pl-12"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-white mb-3">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neon-cyan" />
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="input-field pl-12"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-white mb-3">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neon-cyan" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    className="input-field pl-12 pr-12"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleInputChange}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-neon-cyan hover:text-neon-cyan/80 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-white mb-3">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neon-cyan" />
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    required
                    className="input-field pl-12 pr-12"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-neon-cyan hover:text-neon-cyan/80 transition-colors"
                  >
                    {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="referralCode" className="block text-sm font-medium text-white mb-3">
                  Referral Code (Optional)
                </label>
                <div className="relative">
                  <Target className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neon-purple" />
                  <input
                    id="referralCode"
                    name="referralCode"
                    type="text"
                    className="input-field pl-12"
                    placeholder="Enter referral code"
                    value={formData.referralCode}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <motion.button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary py-4 text-lg disabled:opacity-50 disabled:cursor-not-allowed group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-dark-950 border-t-transparent rounded-full animate-spin mr-3"></div>
                    Initializing...
                  </div>
                ) : (
                  <div className="flex items-center justify-center">
                    <Star className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform" />
                    Create Account
                  </div>
                )}
              </motion.button>

              <div className="text-center pt-4">
                <span className="text-dark-300">Already have an account? </span>
                <button
                  type="button"
                  onClick={() => router.push('/login')}
                  className="text-neon-cyan hover:text-neon-cyan/80 font-medium transition-colors"
                >
                  Sign in
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 gap-4"
        >
          <div className="card-glass text-center py-4">
            <Shield className="w-6 h-6 text-neon-cyan mx-auto mb-2" />
            <div className="text-sm text-white font-medium">Secure</div>
            <div className="text-xs text-dark-400">Encryption</div>
          </div>
          <div className="card-glass text-center py-4">
            <Zap className="w-6 h-6 text-neon-purple mx-auto mb-2" />
            <div className="text-sm text-white font-medium">Instant</div>
            <div className="text-xs text-dark-400">Activation</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
