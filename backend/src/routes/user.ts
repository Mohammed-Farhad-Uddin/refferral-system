import express from 'express';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import User from '../models/User';
import Referral from '../models/Referral';
import Purchase from '../models/Purchase';

const router = express.Router();

// Get user profile
router.get('/profile', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const user = await User.findById(req.user!._id).select('-password');
    res.json({ user });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get user dashboard data
router.get('/dashboard', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const userId = req.user!._id;

    // Get referral statistics
    const totalReferred = await Referral.countDocuments({ referrer: userId });
    const convertedReferred = await Referral.countDocuments({ 
      referrer: userId, 
      status: 'converted' 
    });

    // Get total credits earned
    const user = await User.findById(userId).select('credits');
    const totalCredits = user?.credits || 0;

    // Get recent referrals
    const recentReferrals = await Referral.find({ referrer: userId })
      .populate('referred', 'name email createdAt')
      .sort({ createdAt: -1 })
      .limit(10);

    // Get recent purchases
    const recentPurchases = await Purchase.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(10);

    res.json({
      stats: {
        totalReferred,
        convertedReferred,
        totalCredits
      },
      recentReferrals,
      recentPurchases,
      referralLink: `${process.env.FRONTEND_URL}/register?r=${req.user!.referralCode}`
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// Get referral link
router.get('/referral-link', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const referralLink = `${process.env.FRONTEND_URL}/register?r=${req.user!.referralCode}`;
    res.json({ referralLink });
  } catch (error) {
    console.error('Referral link error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
