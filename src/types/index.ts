export interface User {
  id: string;
  email: string;
  username: string;
  mfa_enabled: boolean;
}

export interface AuthTokens {
  access: string;
  refresh: string;
}

export interface LoginResponse {
  access: string;
  refresh: string;
  user: User;
}

export interface RegisterResponse {
  id: string;
  email: string;
  username: string;
  detail: string;
}

export interface Profile {
  user_id: string;
  username: string;
  bio: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface ProfileUpdate {
  username?: string;
  bio?: string;
}

export interface UserPreferences {
  theme: 'dark' | 'light' | 'system';
  email_notifications: boolean;
  push_notifications: boolean;
  show_online_status: boolean;
  allow_messages_from: 'everyone' | 'followers' | 'none';
}

export interface ApiError {
  detail: string;
  [key: string]: unknown;
}
