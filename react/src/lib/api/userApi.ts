import { apiClient } from './apiClient';
import type { UserProfileData } from '../../types/user.types';

export const userApi = {
  getUsers: async (): Promise<UserProfileData[]> => {
    const { data } = await apiClient.get<UserProfileData[]>('/users');
    return data;
  },

  getUser: async (id: number): Promise<UserProfileData> => {
    const { data } = await apiClient.get<UserProfileData>(`/users/${id}`);
    return data;
  },

  updateUser: async (id: number, userData: Partial<UserProfileData>): Promise<UserProfileData> => {
    const { data } = await apiClient.put<UserProfileData>(`/users/${id}`, userData);
    return data;
  },

  deleteUser: async (id: number): Promise<void> => {
    await apiClient.delete(`/users/${id}`);
  },
};