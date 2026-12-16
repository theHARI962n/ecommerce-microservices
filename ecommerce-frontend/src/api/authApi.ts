import apiClient from './client';
import type { 
  LoginRequest, 
  RegisterRequest, 
  AuthResponse, 
  User 
} from '../types';

export const login = async (data: LoginRequest): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>('/api/auth/login', data);
  return response.data;
};

export const register = async (data: RegisterRequest): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>('/api/auth/register', data);
  return response.data;
};

// export const getMe = async (): Promise<User> => {
//   const response = await apiClient.get<User>('/api/users/me');
//   return response.data;
// };

export const getMe = async (
  token?: string
): Promise<User> => {

  const response = await apiClient.get<User>(
    '/api/users/me',
    token
      ? {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      : undefined
  );

  return response.data;

};

export const authApi = {
  login,
  register,
  getMe,
};

export default authApi;
