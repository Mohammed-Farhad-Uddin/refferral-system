import mongoose, { Document, Schema } from 'mongoose';

export interface ICreditTransaction extends Document {
  user: mongoose.Types.ObjectId;
  amount: number;
  type: 'earned' | 'spent' | 'bonus';
  source: 'referral' | 'purchase' | 'manual' | 'spending';
  description: string;
  relatedPurchase?: mongoose.Types.ObjectId;
  relatedReferral?: mongoose.Types.ObjectId;
  createdAt: Date;
}

const CreditTransactionSchema = new Schema<ICreditTransaction>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  type: {
    type: String,
    enum: ['earned', 'spent', 'bonus'],
    required: true
  },
  source: {
    type: String,
    enum: ['referral', 'purchase', 'manual', 'spending'],
    required: true
  },
  description: {
    type: String,
    required: true
  },
  relatedPurchase: {
    type: Schema.Types.ObjectId,
    ref: 'Purchase'
  },
  relatedReferral: {
    type: Schema.Types.ObjectId,
    ref: 'Referral'
  }
}, {
  timestamps: true
});

export default mongoose.model<ICreditTransaction>('CreditTransaction', CreditTransactionSchema);
