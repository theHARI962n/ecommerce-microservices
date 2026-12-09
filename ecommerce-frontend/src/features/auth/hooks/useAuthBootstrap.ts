import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuthStore } from '../stores/authStore';
import { getMe } from '../../../api/authApi';

export const useAuthBootstrap = () => {
  const { token, setUser, logout } = useAuthStore();

  const { data: user, isError, isLoading, isSuccess } = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: getMe,
    enabled: !!token,
    retry: false,
    staleTime: Infinity, // User info doesn't change often
  });

  useEffect(() => {
    if (isSuccess && user) {
      setUser(user);
    }
  }, [isSuccess, user, setUser]);

  useEffect(() => {
    if (isError) {
      logout();
    }
  }, [isError, logout]);

  return { isLoading: !!token && isLoading, isBootstrapComplete: !isLoading || !token };
};
