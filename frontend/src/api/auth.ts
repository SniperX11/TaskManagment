import apiClient from './axios';
import type { AuthResponse } from '../types';

export const login = async (email: string, password: string): Promise<AuthResponse> => {
  const { data } = await apiClient.post<AuthResponse>('/api/auth/login', { email, password });
  return data;
};

export const register = async (
  email: string,
  password: string,
  name: string,
  role: string
): Promise<AuthResponse> => {
  const { data } = await apiClient.post<AuthResponse>('/api/auth/register', {
    email,
    password,
    name,
    role,
  });
  return data;
};
