export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const TOKEN_KEY = 'auth_token';
export const USER_KEY = 'auth_user';

export const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
} as const;

export const STATUSES = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
} as const;