import mongoose, { Document, Schema } from 'mongoose';

export interface IEvent extends Document {
  type: 'task' | 'note' | 'reminder';
  date: string;
  title: string;
  description: string;
  time: string;
  reminder: boolean;
  reminderTime: string;
  createdAt: Date;
  updatedAt: Date;
}

const eventSchema = new Schema<IEvent>(
  {
    type: {
      type: String,
      enum: ['task', 'note', 'reminder'],
      default: 'reminder'
    },
    date: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    time: { type: String, default: '09:00' },
    reminder: { type: Boolean, default: false },
    reminderTime: {
      type: String,
      enum: ['15', '30', '60', '1440'],
      default: '30'
    },
  },
  { timestamps: true }
);

export const Event = mongoose.model<IEvent>('Event', eventSchema);
