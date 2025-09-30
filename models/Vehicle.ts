import mongoose, { Schema, Model } from 'mongoose';

export interface IVehicle {
  _id?: string;
  title: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  originalPrice?: number;
  mileage: number;
  condition: 'Excellent' | 'Very Good' | 'Good' | 'Fair';
  fuelType: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid' | 'CNG' | 'LPG';
  transmission: 'Automatic' | 'Manual' | 'Semi-Automatic' | 'CVT';
  engineCapacity: string;
  color: string;
  interiorColor?: string;
  bodyType: 'Sedan' | 'SUV' | 'Coupe' | 'Hatchback' | 'Convertible' | 'Wagon' | 'Van' | 'Truck';
  seatingCapacity: number;
  doors: 2 | 3 | 4 | 5;
  ownershipHistory: number;
  registrationNumber?: string;
  vinNumber?: string;
  description: string;
  features: string[];
  images: {
    url: string;
    alt: string;
    isPrimary: boolean;
    order: number;
  }[];
  status: 'available' | 'sold' | 'reserved' | 'under_inspection';
  isFeatured: boolean;
  location?: string;
  warrantyAvailable: boolean;
  warrantyDetails?: string;
  serviceHistory: boolean;
  accidentHistory: boolean;
  inspectionReport?: string;
  videoUrl?: string;
  views: number;
  inquiries: number;
  createdBy: mongoose.Types.ObjectId;
  updatedBy?: mongoose.Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

const VehicleSchema = new Schema<IVehicle>(
  {
    title: { type: String, required: true, maxlength: 200 },
    slug: { type: String, required: true, unique: true, index: true },
    brand: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: Number, required: true, min: 1990, max: 2025 },
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number },
    mileage: { type: Number, required: true, min: 0 },
    condition: {
      type: String,
      required: true,
      enum: ['Excellent', 'Very Good', 'Good', 'Fair'],
      default: 'Good',
    },
    fuelType: {
      type: String,
      required: true,
      enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG', 'LPG'],
    },
    transmission: {
      type: String,
      required: true,
      enum: ['Automatic', 'Manual', 'Semi-Automatic', 'CVT'],
    },
    engineCapacity: { type: String, required: true },
    color: { type: String, required: true },
    interiorColor: { type: String },
    bodyType: {
      type: String,
      required: true,
      enum: ['Sedan', 'SUV', 'Coupe', 'Hatchback', 'Convertible', 'Wagon', 'Van', 'Truck'],
    },
    seatingCapacity: { type: Number, required: true, min: 2, max: 15 },
    doors: { type: Number, required: true, enum: [2, 3, 4, 5] },
    ownershipHistory: { type: Number, required: true, min: 0 },
    registrationNumber: { type: String },
    vinNumber: { type: String },
    description: { type: String, required: true, maxlength: 2000 },
    features: { type: [String], required: true },
    images: {
      type: [
        {
          url: { type: String, required: true },
          alt: { type: String, required: true },
          isPrimary: { type: Boolean, default: false },
          order: { type: Number, default: 0 },
        },
      ],
      required: true,
      validate: {
        validator: function(v: any[]) {
          return v && v.length >= 3 && v.length <= 15;
        },
        message: 'Vehicle must have between 3 and 15 images'
      }
    },
    status: {
      type: String,
      required: true,
      enum: ['available', 'sold', 'reserved', 'under_inspection'],
      default: 'available',
      index: true,
    },
    isFeatured: { type: Boolean, required: true, default: false, index: true },
    location: { type: String },
    warrantyAvailable: { type: Boolean, required: true, default: false },
    warrantyDetails: { type: String },
    serviceHistory: { type: Boolean, required: true, default: false },
    accidentHistory: { type: Boolean, required: true, default: false },
    inspectionReport: { type: String },
    videoUrl: { type: String },
    views: { type: Number, required: true, default: 0 },
    inquiries: { type: Number, required: true, default: 0 },
    createdBy: { type: Schema.Types.ObjectId, ref: 'Admin', required: true },
    updatedBy: { type: Schema.Types.ObjectId, ref: 'Admin' },
  },
  {
    timestamps: true,
  }
);

// Create indexes
VehicleSchema.index({ brand: 1 });
VehicleSchema.index({ year: -1 });
VehicleSchema.index({ createdAt: -1 });

const Vehicle: Model<IVehicle> =
  mongoose.models.Vehicle || mongoose.model<IVehicle>('Vehicle', VehicleSchema);

export default Vehicle;
