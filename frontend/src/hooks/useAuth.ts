import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../api/auth';
import { useAuthStore } from '../stores/authStore';
import type { User } from '../types';

export const useLogin = () => {
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      login(email, password),
    onSuccess: (data) => {
      const user: User = {
        userId: data.userId,
        email: data.email,
        name: data.name,
        role: data.role as User['role'],
      };
      setAuth(data.token, user);
      navigate('/dashboard');
    },
  });
};

export const useRegister = () => {
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: ({
      email,
      password,
      name,
      role,
    }: {
      email: string;
      password: string;
      name: string;
      role: string;
    }) => register(email, password, name, role),
    onSuccess: (data) => {
      const user: User = {
        userId: data.userId,
        email: data.email,
        name: data.name,
        role: data.role as User['role'],
      };
      setAuth(data.token, user);
      navigate('/dashboard');
    },
  });
};
