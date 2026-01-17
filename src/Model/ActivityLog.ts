import mongoose, { Schema, Document } from 'mongoose';
import { ActivityAction } from '../types';

/**
 * Activity Log document interface
 */
export interface IActivityLog extends Document {
  mover: mongoose.Types.ObjectId;
  action: ActivityAction;
  items: mongoose.Types.ObjectId[];
  timestamp: Date;
}

/**
 * Activity Log schema definition
 */
const ActivityLogSchema = new Schema<IActivityLog>(
  {
    mover: {
      type: Schema.Types.ObjectId,
      ref: 'Mover',
      required: [true, 'Mover reference is required']
    },
    action: {
      type: String,
      enum: Object.values(ActivityAction),
      required: [true, 'Action is required']
    },
    items: [{
      type: Schema.Types.ObjectId,
      ref: 'Item'
    }],
    timestamp: {
      type: Date,
      default: Date.now
    }
  }
);

// Index for efficient querying by mover and timestamp
ActivityLogSchema.index({ mover: 1, timestamp: -1 });

export const ActivityLog = mongoose.model<IActivityLog>('ActivityLog', ActivityLogSchema);