import mongoose from 'mongoose';

const animationSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      trim: true
    },
    summary: {
      type: String,
      required: true,
      trim: true
    },
    coverImage: {
      type: String,
      required: true,
      trim: true
    },
    demoUrl: {
      type: String,
      default: ''
    },
    tools: {
      type: [String],
      default: []
    },
    featured: {
      type: Boolean,
      default: false
    },
    year: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

animationSchema.index({ featured: -1, createdAt: -1 });

const Animation = mongoose.model('Animation', animationSchema);

export default Animation;

