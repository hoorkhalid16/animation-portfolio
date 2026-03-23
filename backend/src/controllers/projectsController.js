import Project from '../models/Project.js';
import asyncHandler from '../utils/asyncHandler.js';
import slugify from '../utils/slugify.js';

const normalizeList = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean);
  }

  if (typeof value === 'string') {
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

export const getProjects = asyncHandler(async (request, response) => {
  const projects = await Project.find().sort({ featured: -1, createdAt: -1 });
  response.status(200).json(projects);
});

export const createProject = asyncHandler(async (request, response) => {
  const { title, summary, description, coverImage, featured, liveUrl, repoUrl, year } = request.body;

  if (!title || !summary || !description || !coverImage) {
    const error = new Error('title, summary, description, and coverImage are required.');
    error.statusCode = 400;
    throw error;
  }

  const baseSlug = slugify(request.body.slug || title);
  const matchingProjects = await Project.countDocuments({ slug: new RegExp(`^${baseSlug}(-\\d+)?$`, 'i') });
  const slug = matchingProjects ? `${baseSlug}-${matchingProjects + 1}` : baseSlug;

  const project = await Project.create({
    title,
    slug,
    summary,
    description,
    coverImage,
    tags: normalizeList(request.body.tags),
    stack: normalizeList(request.body.stack),
    featured: Boolean(featured),
    liveUrl: liveUrl || '',
    repoUrl: repoUrl || '',
    year: year || ''
  });

  response.status(201).json(project);
});

