import mongoose from 'mongoose';

const roadmapStepSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  stepId: { type: String, required: true },
  phase: { type: String, required: true }, // beginner, intermediate, advanced
  name: { type: String, required: true },
  completed: { type: Boolean, default: false },
  completedAt: { type: Date },
}, { timestamps: true });

roadmapStepSchema.index({ userId: 1, stepId: 1 }, { unique: true });

export default mongoose.model('RoadmapStep', roadmapStepSchema);
