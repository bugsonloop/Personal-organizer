import mongoose, { Document, Schema } from 'mongoose';

export interface IRoutineCell extends Document {
  time: string;
  day: string;
  activity: string;
  createdAt: Date;
  updatedAt: Date;
}

const routineCellSchema = new Schema<IRoutineCell>(
  {
    time: { type: String, required: true },
    day: {
      type: String,
      enum: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      required: true
    },
    activity: { type: String, default: '' },
  },
  { timestamps: true }
);

// Create a compound index for time + day to ensure uniqueness
routineCellSchema.index({ time: 1, day: 1 }, { unique: true });

export const RoutineCell = mongoose.model<IRoutineCell>('RoutineCell', routineCellSchema);
