import mongoose from 'mongoose';

const courseSchema = new mongoose.Schema({
  courseName: { type: String, required: true, trim: true, maxlength: 120 },
  courseCode: { type: String, required: true, unique: true, uppercase: true, trim: true, maxlength: 20 },
  description: { type: String, trim: true, maxlength: 2000, default: '' },
  duration: { type: String, required: true, trim: true, maxlength: 80 },
  fees: { type: Number, required: true, min: 0 }
}, { timestamps: true });

export default mongoose.model('Course', courseSchema);
