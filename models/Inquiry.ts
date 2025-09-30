import mongoose, { Schema, Model } from 'mongoose';

export interface IInquiry {
  _id?: string;
  vehicleId: mongoose.Types.ObjectId;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  message: string;
  status: 'new' | 'contacted' | 'interested' | 'not_interested' | 'closed';
  notes?: string;
  createdAt?: Date;
  respondedAt?: Date;
}

const InquirySchema = new Schema<IInquiry>(
  {
    vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true, index: true },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    customerPhone: { type: String, required: true },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ['new', 'contacted', 'interested', 'not_interested', 'closed'],
      default: 'new',
      required: true,
      index: true,
    },
    notes: { type: String },
    respondedAt: { type: Date },
  },
  {
    timestamps: true,
  }
);

// Create indexes
InquirySchema.index({ createdAt: -1 });

const Inquiry: Model<IInquiry> =
  mongoose.models.Inquiry || mongoose.model<IInquiry>('Inquiry', InquirySchema);

export default Inquiry;
