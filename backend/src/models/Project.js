import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    summary: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true,
      trim: true
    },
    coverImage: {
      type: String,
      required: true,
      trim: true
    },
    tags: {
      type: [String],
      default: []
    },
    stack: {
      type: [String],
      default: []
    },
    liveUrl: {
      type: String,
      default: ''
    },
    repoUrl: {
      type: String,
      default: ''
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

projectSchema.index({ featured: -1, createdAt: -1 });

const Project = mongoose.model('Project', projectSchema);

export default Project;

