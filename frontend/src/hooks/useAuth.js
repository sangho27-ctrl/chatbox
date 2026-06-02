import { useEffect } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { authService } from '../services/auth.service';
import { useAuthStore } from '../store/auth.store';

export const useAuth = () => {
  const setUser = useAuthStore((state) => state.setUser);
  const logoutStore = useAuthStore((state) => state.logout);

  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      if (data.success) {
        setUser(data.data.user);
      }
    },
  });

  const registerMutation = useMutation({
    mutationFn: authService.register,
  });

  const logoutMutation = useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      logoutStore();
    },
  });

  const useMe = () => {
    const query = useQuery({
      queryKey: ['me'],
      queryFn: authService.getMe,
      enabled: !!localStorage.getItem('token'),
    });

    useEffect(() => {
      if (query.data?.success) {
        setUser(query.data.data);
      }
    }, [query.data, setUser]);

    return query;
  };

  return {
    login: loginMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    register: registerMutation.mutateAsync,
    isRegistering: registerMutation.isPending,
    logout: logoutMutation.mutateAsync,
    isLoggingOut: logoutMutation.isPending,
    useMe,
  };
};
