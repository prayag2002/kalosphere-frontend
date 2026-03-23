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
  id: string;
  user_id: string;
  display_name: string;
  bio: string;
  avatar_url: string | null;
  location: string;
  website: string;
  created_at: string;
  updated_at: string;
}

export interface ProfileUpdate {
  display_name?: string;
  bio?: string;
  location?: string;
  website?: string;
}

export interface UserPreferences {
  theme: 'dark' | 'light';
  email_notifications: boolean;
  push_notifications: boolean;
  content_language: string;
}

export interface ApiError {
  detail: string;
  [key: string]: unknown;
}
