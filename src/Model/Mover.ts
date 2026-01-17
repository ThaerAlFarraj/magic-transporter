import mongoose, { Schema, Document } from 'mongoose';
import { QuestState } from '../types';

/**
 * Magic Mover document interface
 */
export interface IMover extends Document {
  name: string;
  weightLimit: number;
  questState: QuestState;
  currentLoad: number;
  items: mongoose.Types.ObjectId[];
  missionsCompleted: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Magic Mover schema definition
 */
const MoverSchema = new Schema<IMover>(
  {
    name: {
      type: String,
      required: [true, 'Mover name is required'],
      trim: true,
      minlength: [1, 'Name must not be empty']
    },
    weightLimit: {
      type: Number,
      required: [true, 'Weight limit is required'],
      min: [1, 'Weight limit must be greater than 0']
    },
    questState: {
      type: String,
      enum: Object.values(QuestState),
      default: QuestState.RESTING
    },
    currentLoad: {
      type: Number,
      default: 0,
      min: 0
    },
    items: [{
      type: Schema.Types.ObjectId,
      ref: 'Item'
    }],
    missionsCompleted: {
      type: Number,
      default: 0,
      min: 0
    }
  },
  {
    timestamps: true
  }
);

// Index for efficient querying of top performers
MoverSchema.index({ missionsCompleted: -1 });

export const Mover = mongoose.model<IMover>('Mover', MoverSchema);