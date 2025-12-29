/**
 * Type Definitions for API Responses
 */

export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  date_joined: string;
}

export interface UserProfile {
  id: number;
  user: User;
  full_name: string;
  bio: string | null;
  avatar: string | null;
  avatar_url: string | null;
  phone_number: string | null;
  completed_surahs: number;
  completed_quizzes: number;
  prayer_streak: number;
  total_points: number;
  preferred_language: 'ky' | 'ru' | 'en';
  notification_enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  access: string;
  refresh: string;
}

export interface RegisterData {
  username: string;
  email: string;
  password: string;
  password_confirm: string;
  full_name: string;
}

export interface ApiError {
  message: string;
  details?: Record<string, string[]>;
}
