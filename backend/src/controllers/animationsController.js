import Animation from '../models/Animation.js';
import asyncHandler from '../utils/asyncHandler.js';

export const getAnimations = asyncHandler(async (request, response) => {
  const animations = await Animation.find().sort({ featured: -1, createdAt: -1 });
  response.status(200).json(animations);
});

