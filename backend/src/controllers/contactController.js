import ContactMessage from '../models/ContactMessage.js';
import asyncHandler from '../utils/asyncHandler.js';

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

export const createContactMessage = asyncHandler(async (request, response) => {
  const { name, email, message, company, projectType, budgetRange } = request.body;

  if (!name || !email || !message) {
    const error = new Error('name, email, and message are required.');
    error.statusCode = 400;
    throw error;
  }

  if (!isValidEmail(email)) {
    const error = new Error('Provide a valid email address.');
    error.statusCode = 400;
    throw error;
  }

  const contactMessage = await ContactMessage.create({
    name,
    email,
    message,
    company: company || '',
    projectType: projectType || '',
    budgetRange: budgetRange || ''
  });

  response.status(201).json({
    message: 'Your message has been received.',
    entry: contactMessage
  });
});

