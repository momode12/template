import { useMemo } from 'react';
import { useAuth } from './useAuth';
import type { UserProfileData } from '../types/user.types';

export const useProfile = () => {
  const { user } = useAuth();
  
  // Utiliser useMemo au lieu de useState + useEffect
  const profile = useMemo(() => {
    return user ? (user as UserProfileData) : null;
  }, [user]);

  const isLoading = !profile;

  return { profile, isLoading };
};