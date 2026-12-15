import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ['admin'], default: 'admin', immutable: true },
  bootstrapAdmin: { type: Boolean, select: false, immutable: true }
}, { timestamps: true });

userSchema.index(
  { bootstrapAdmin: 1 },
  { unique: true, partialFilterExpression: { bootstrapAdmin: true } }
);

export default mongoose.model('User', userSchema);
