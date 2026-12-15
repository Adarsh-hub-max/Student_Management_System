import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  studentId: { type: String, required: true, unique: true, trim: true, uppercase: true, maxlength: 30 },
  name: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, required: true, trim: true, maxlength: 20 },
  gender: { type: String, required: true, enum: ['Female', 'Male', 'Non-binary', 'Prefer not to say'] },
  dateOfBirth: { type: Date, required: true },
  address: { type: String, required: true, trim: true, maxlength: 500 },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  admissionDate: { type: Date, required: true }
}, { timestamps: true });

export default mongoose.model('Student', studentSchema);
