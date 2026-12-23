export type AuthView = 'register' | 'login' | 'home';

export type ApiMode = 'api' | 'mock';

export interface RegisterFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface LoginFormValues {
  email: string;
  password: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  track: string;
  xp: number;
  level: number;
}

export interface AuthSession {
  user: UserProfile;
  token: string;
  mode: ApiMode;
  authenticatedAt: string;
}

export interface AuthSuccessResponse {
  user: UserProfile;
  token: string;
  mode: ApiMode;
  message: string;
}

export type AuthErrorCode =
  | 'EMAIL_ALREADY_EXISTS'
  | 'INVALID_CREDENTIALS'
  | 'VALIDATION_ERROR'
  | 'NETWORK_ERROR'
  | 'UNKNOWN_ERROR';

export interface ApiErrorResponse {
  message: string;
  code: AuthErrorCode;
  status: number;
  field?: 'fullName' | 'email' | 'password' | 'confirmPassword';
}

export interface FeedbackMessage {
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
}
