// TODO: connect via lib/db.ts
import mongoose, { Schema, models } from 'mongoose'

const InquirySchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    projectType: { type: String, required: true },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
)

export default models.Inquiry || mongoose.model('Inquiry', InquirySchema)

