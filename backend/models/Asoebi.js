import mongoose from 'mongoose';

const asoebiSchema = new mongoose.Schema({
  buyerName: {
    type: String,
    required: true,
    trim: true
  },
  phoneNumber: {
    type: String,
    required: true
  },
  packageSelected: {
    type: String,
    required: true // e.g., "Full Attire", "Headpiece Only"
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  deliveryNotes: {
    type: String,
    default: ''
  }
}, { timestamps: true });

export default mongoose.model('Asoebi', asoebiSchema);
