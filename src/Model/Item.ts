import mongoose, { Schema, Document } from 'mongoose';

/**
 * Magic Item document interface
 */
export interface IItem extends Document {
  name: string;
  weight: number;
  isLoaded: boolean;
  mover?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Magic Item schema definition
 */
const ItemSchema = new Schema<IItem>(
  {
    name: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
      minlength: [1, 'Name must not be empty']
    },
    weight: {
      type: Number,
      required: [true, 'Weight is required'],
      min: [0.1, 'Weight must be greater than 0']
    },
    isLoaded: {
      type: Boolean,
      default: false
    },
    mover: {
      type: Schema.Types.ObjectId,
      ref: 'Mover',
      default: null
    }
  },
  {
    timestamps: true
  }
);

// Index for querying available items
ItemSchema.index({ isLoaded: 1 });

export const Item = mongoose.model<IItem>('Item', ItemSchema);