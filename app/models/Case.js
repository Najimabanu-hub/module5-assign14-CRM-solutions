import mongoose from 'mongoose'

const caseSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  priority: { type: String, enum: ['low','medium','high'], default: 'low' },
  status: { type: String, enum: ['open','in_progress','closed'], default: 'open' }
}, { timestamps: true })

export default mongoose.model('Case', caseSchema)
