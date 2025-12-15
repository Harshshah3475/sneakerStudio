import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IDesign extends Document {
  userId: string;
  productId: string;
  customizations: {
    upper: { color: string; material: string };
    sole: { color: string; material: string };
    laces: { color: string; material: string };
    [key: string]: any;
  };
  previewImage?: string;
  text?: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const DesignSchema: Schema = new Schema(
  {
    userId: { type: String, required: true },
    productId: { type: String, required: true },
    customizations: { type: Schema.Types.Mixed, required: true },
    previewImage: { type: String },
    text: { type: String },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

// Prevent overwrite model compilation error in HMR
const Design: Model<IDesign> =
  mongoose.models.Design || mongoose.model<IDesign>('Design', DesignSchema);

export default Design;
