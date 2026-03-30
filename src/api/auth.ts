import { authClient } from './client';
import type { LoginResponse, RegisterResponse } from '@/types';

export const authApi = {
  login(email: string, password: string) {
    return authClient.post<LoginResponse>('/login/', { email, password });
  },

  register(email: string, username: string, password: string) {
    return authClient.post<RegisterResponse>('/register/', { email, username, password });
  },

  logout(refresh: string) {
    return authClient.post('/logout/', { refresh });
  },

  refreshToken(refresh: string) {
    return authClient.post<{ access: string }>('/refresh/', { refresh });
  },

  verifyEmail(token: string) {
    return authClient.get(`/verify-email/?token=${token}`);
  },

  resendVerification(email: string) {
    return authClient.post('/resend-verification/', { email });
  },

  forgotPassword(email: string) {
    return authClient.post('/forgot-password/', { email });
  },

  resetPassword(token: string, new_password: string, confirm_password: string) {
    return authClient.post('/reset-password/', { token, new_password, confirm_password });
  },

  changePassword(current_password: string, new_password: string, confirm_password: string) {
    return authClient.post('/change-password/', { current_password, new_password, confirm_password });
  },

  getProfile() {
    return authClient.get('/profile/');
  },

  deactivateAccount(password: string) {
    return authClient.post('/deactivate-account/', { password, confirm_deactivation: true });
  },
};
