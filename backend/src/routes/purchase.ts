import express from 'express';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { validateRequest, schemas } from '../middleware/validation';
import Purchase from '../models/Purchase';
import User from '../models/User';
import Referral from '../models/Referral';
import CreditTransaction from '../models/CreditTransaction';
import mongoose from 'mongoose';

const router = express.Router();

// Make a purchase
router.post('/', authenticateToken, validateRequest(schemas.purchase), async (req: AuthRequest, res) => {
  const session = await mongoose.startSession();
  
  try {
    await session.withTransaction(async () => {
      const { productId, productName, amount } = req.body;
      const userId = req.user!._id;

      // Check if this is the user's first purchase
      const existingPurchases = await Purchase.countDocuments({ user: userId });
      const isFirstPurchase = existingPurchases === 0;

      // Create purchase record
      const purchase = new Purchase({
        user: userId,
        productId,
        productName,
        amount,
        isFirstPurchase,
        creditsEarned: isFirstPurchase ? 2 : 0
      });

      await purchase.save({ session });

      // Award credits for first purchase
      if (isFirstPurchase) {
        // Update user credits
        await User.findByIdAndUpdate(
          userId,
          { $inc: { credits: 2 } },
          { session }
        );

        // Create credit transaction record
        const creditTransaction = new CreditTransaction({
          user: userId,
          amount: 2,
          type: 'earned',
          source: 'purchase',
          description: 'First purchase bonus',
          relatedPurchase: purchase._id
        });

        await creditTransaction.save({ session });

        // Check for referral credits
        const referral = await Referral.findOne({ referred: userId }).session(session);
        if (referral && !referral.creditsAwarded) {
          // Award credits to referrer
          await User.findByIdAndUpdate(
            referral.referrer,
            { $inc: { credits: 2 } },
            { session }
          );

          // Award credits to referred user (additional 2 credits)
          await User.findByIdAndUpdate(
            userId,
            { $inc: { credits: 2 } },
            { session }
          );

          // Update referral status
          referral.status = 'converted';
          referral.creditsAwarded = true;
          await referral.save({ session });

          // Create credit transaction for referrer
          const referrerCreditTransaction = new CreditTransaction({
            user: referral.referrer,
            amount: 2,
            type: 'earned',
            source: 'referral',
            description: 'Referral bonus - referred user made first purchase',
            relatedReferral: referral._id,
            relatedPurchase: purchase._id
          });

          await referrerCreditTransaction.save({ session });

          // Create credit transaction for referred user
          const referredCreditTransaction = new CreditTransaction({
            user: userId,
            amount: 2,
            type: 'earned',
            source: 'referral',
            description: 'Referral bonus - first purchase as referred user',
            relatedReferral: referral._id,
            relatedPurchase: purchase._id
          });

          await referredCreditTransaction.save({ session });

          purchase.referralCreditsAwarded = true;
          purchase.creditsEarned = 4; // 2 for first purchase + 2 for referral
          await purchase.save({ session });
        }
      }

      res.json({
        message: 'Purchase completed successfully',
        purchase: {
          id: purchase._id,
          productName,
          amount,
          creditsEarned: purchase.creditsEarned,
          isFirstPurchase,
          referralCreditsAwarded: purchase.referralCreditsAwarded
        }
      });
    });
  } catch (error) {
    console.error('Purchase error:', error);
    res.status(500).json({ message: 'Internal server error' });
  } finally {
    await session.endSession();
  }
});

// Get purchase history
router.get('/history', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const purchases = await Purchase.find({ user: req.user!._id })
      .sort({ createdAt: -1 });

    res.json({ purchases });
  } catch (error) {
    console.error('Purchase history error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
