import mongoose from 'mongoose';

const guestbookSchema = new mongoose.Schema({
  authorName: {
    type: String,
    required: true,
    trim: true
  },
  message: {
    type: String,
    required: true,
    trim: true
  }
}, { timestamps: true });

export default mongoose.model('Guestbook', guestbookSchema);
