import mongoose from 'mongoose';

const capsuleSchema = new mongoose.Schema({
  senderName: {
    type: String,
    required: true,
    trim: true
  },
  letterContent: {
    type: String,
    required: true
  },
  unlockDate: {
    type: Date,
    required: true // Set to the wedding date or anniversary
  },
  isPublicAfterUnlock: {
    type: Boolean,
    default: true // If true, guests can read it on the site once unlocked. If false, only the couple sees it.
  }
}, { timestamps: true });

export default mongoose.model('Capsule', capsuleSchema);
