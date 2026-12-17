import mongoose from 'mongoose';

const rsvpSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  attending: {
    type: Boolean,
    required: true
  },
  plusOnes: {
    type: Number,
    default: 0,
    min: 0
  },
  dietaryRestrictions: {
    type: String,
    default: 'None'
  }
}, { timestamps: true });

export default mongoose.model('RSVP', rsvpSchema);
