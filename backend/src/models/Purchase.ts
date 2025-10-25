import mongoose, { Document, Schema } from 'mongoose';

export interface IPurchase extends Document {
  user: mongoose.Types.ObjectId;
  productId: string;
  productName: string;
  amount: number;
  creditsEarned: number;
  isFirstPurchase: boolean;
  referralCreditsAwarded: boolean;
  createdAt: Date;
}

const PurchaseSchema = new Schema<IPurchase>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  productId: {
    type: String,
    required: true
  },
  productName: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: [0, 'Amount cannot be negative']
  },
  creditsEarned: {
    type: Number,
    default: 0
  },
  isFirstPurchase: {
    type: Boolean,
    default: false
  },
  referralCreditsAwarded: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

export default mongoose.model<IPurchase>('Purchase', PurchaseSchema);
