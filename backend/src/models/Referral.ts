import mongoose, { Document, Schema } from 'mongoose';

export interface IReferral extends Document {
  referrer: mongoose.Types.ObjectId;
  referred: mongoose.Types.ObjectId;
  status: 'pending' | 'converted' | 'expired';
  creditsAwarded: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ReferralSchema = new Schema<IReferral>({
  referrer: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  referred: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'converted', 'expired'],
    default: 'pending'
  },
  creditsAwarded: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Ensure one referral relationship per referred user
ReferralSchema.index({ referred: 1 }, { unique: true });

export default mongoose.model<IReferral>('Referral', ReferralSchema);
