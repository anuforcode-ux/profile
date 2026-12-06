import { apiRequest } from './apiClient';

export const adminService = {
  login: (credentials) =>
    apiRequest('/admin/login', {
      method: 'POST',
      body: credentials,
      timeoutMs: 8000,
    }),

  getProfile: (token) =>
    apiRequest('/admin/me', {
      token,
    }),

  // Projects CRUD
  createProject: (payload, token) =>
    apiRequest('/projects', { method: 'POST', body: payload, token, timeoutMs: 8000 }),

  updateProject: (id, payload, token) =>
    apiRequest(`/projects/${id}`, { method: 'PUT', body: payload, token, timeoutMs: 8000 }),

  deleteProject: (id, token) =>
    apiRequest(`/projects/${id}`, { method: 'DELETE', token, timeoutMs: 8000 }),

  // Skills CRUD
  createSkill: (payload, token) =>
    apiRequest('/skills', { method: 'POST', body: payload, token, timeoutMs: 8000 }),

  updateSkill: (id, payload, token) =>
    apiRequest(`/skills/${id}`, { method: 'PUT', body: payload, token, timeoutMs: 8000 }),

  deleteSkill: (id, token) =>
    apiRequest(`/skills/${id}`, { method: 'DELETE', token, timeoutMs: 8000 }),

  // Achievements CRUD
  createAchievement: (payload, token) =>
    apiRequest('/achievements', { method: 'POST', body: payload, token, timeoutMs: 8000 }),

  updateAchievement: (id, payload, token) =>
    apiRequest(`/achievements/${id}`, { method: 'PUT', body: payload, token, timeoutMs: 8000 }),

  deleteAchievement: (id, token) =>
    apiRequest(`/achievements/${id}`, { method: 'DELETE', token, timeoutMs: 8000 }),

  // Messages management
  getMessages: (token) =>
    apiRequest('/admin/messages', { token, timeoutMs: 8000 }),

  markMessageRead: (id, token) =>
    apiRequest(`/admin/messages/${id}/read`, { method: 'PATCH', token, timeoutMs: 8000 }),

  deleteMessage: (id, token) =>
    apiRequest(`/admin/messages/${id}`, { method: 'DELETE', token, timeoutMs: 8000 }),
};
