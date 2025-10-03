import { apiClient } from "./apiService";

import type {
  Credentials
} from '@/types/authorize';

export class AuthService{
  async login(credentials: Credentials){
    return await apiClient.post('/login', credentials );
  }

  async getUser(){
    return await apiClient.get('/user');
  }

  async logout(){
    return await apiClient.get('/logout');
  }
}

export const authService = new AuthService();
