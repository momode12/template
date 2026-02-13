import { authService } from './authService';

export const isAuthenticated = (): boolean => {
  return authService.isAuthenticated();
};

export const getAuthHeader = (): string | null => {
  const token = authService.getToken();
  return token ? `Bearer ${token}` : null;
};

export const getCurrentUser = () => {
  return authService.getUser();
};