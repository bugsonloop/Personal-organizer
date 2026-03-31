import mongoose, { Document, Schema } from 'mongoose';

export interface IHabit extends Document {
  name: string;
  frequency: 'daily' | 'weekdays' | 'weekends';
  completedToday: boolean;
  streak: number;
  weeklyProgress: boolean[];
  createdAt: Date;
  updatedAt: Date;
}

const habitSchema = new Schema<IHabit>(
  {
    name: { type: String, required: true },
    frequency: {
      type: String,
      enum: ['daily', 'weekdays', 'weekends'],
      default: 'daily'
    },
    completedToday: { type: Boolean, default: false },
    streak: { type: Number, default: 0 },
    weeklyProgress: {
      type: [Boolean],
      default: [false, false, false, false, false, false, false]
    },
  },
  { timestamps: true }
);

export const Habit = mongoose.model<IHabit>('Habit', habitSchema);
