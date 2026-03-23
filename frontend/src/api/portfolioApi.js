import { request } from './client.js';

export const getProjects = () => request('/projects');

export const createProject = (project, adminKey) =>
  request('/projects', {
    method: 'POST',
    headers: adminKey ? { 'x-admin-key': adminKey } : {},
    body: JSON.stringify(project)
  });

export const getAnimations = () => request('/animations');

export const sendContactMessage = (message) =>
  request('/contact', {
    method: 'POST',
    body: JSON.stringify(message)
  });

