import { apiClient } from './apiClient';
import type { LoginCredentials, RegisterData, AuthResponse, User } from '../../types/auth.types';

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await apiClient.post<AuthResponse>('/auth/login', credentials);
    return data;
  },

  register: async (registerData: RegisterData): Promise<AuthResponse> => {
    const {  ...dataToSend } = registerData;
    const { data } = await apiClient.post<AuthResponse>('/auth/register', dataToSend);
    return data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout');
  },

  me: async (): Promise<User> => {
    const { data } = await apiClient.get<User>('/auth/me');
    return data;
  },
};