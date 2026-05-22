import mongoose from 'mongoose'

const inquirySchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['corporate', 'travel', 'fleet'],
    required: true,
  },
  location: { type: String, required: true, trim: true },
  groupSize: { type: String, trim: true },
  date: { type: String, trim: true },
  name: { type: String, required: true, trim: true },
  email: { type: String, trim: true, lowercase: true },
  phone: { type: String, required: true, trim: true },
  message: { type: String, trim: true },
  status: {
    type: String,
    enum: ['new', 'contacted', 'converted', 'closed'],
    default: 'new',
  },
  source: { type: String, default: 'website' },
}, {
  timestamps: true,
})

export default mongoose.model('Inquiry', inquirySchema)
