import api from './api';
import type { User } from '../types';

export const userService = {
  getUsers: async () => {
    const response = await api.get<User[]>('/users');
    return response.data;
  },
  getUser: async (id: number) => {
    const response = await api.get<User>(`/users/${id}`);
    return response.data;
  },
  createUser: async (user: Omit<User, 'id'>) => {
    const response = await api.post<User>('/users', user);
    return response.data;
  },
  updateUser: async (id: number, user: Partial<User>) => {
    const response = await api.put<User>(`/users/${id}`, user);
    return response.data;
  }
};
