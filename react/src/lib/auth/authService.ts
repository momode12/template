import { TOKEN_KEY, USER_KEY } from '../utils/constants';
import { storage } from '../utils/storage';
import type { User } from '../../types/auth.types';

export const authService = {
  setToken: (token: string): void => {
    storage.set(TOKEN_KEY, token);
  },

  getToken: (): string | null => {
    return storage.get<string>(TOKEN_KEY);
  },

  removeToken: (): void => {
    storage.remove(TOKEN_KEY);
  },

  setUser: (user: User): void => {
    storage.set(USER_KEY, user);
  },

  getUser: (): User | null => {
    return storage.get<User>(USER_KEY);
  },

  removeUser: (): void => {
    storage.remove(USER_KEY);
  },

  clear: (): void => {
    storage.remove(TOKEN_KEY);
    storage.remove(USER_KEY);
  },

  isAuthenticated: (): boolean => {
    return !!authService.getToken();
  },
};