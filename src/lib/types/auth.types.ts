export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  name: string;
  lastName: string;
  userType: string;
  companyName?: string;
  companyNit?: string;
  companyAddress?: string;
  companyPhone?: string;
}

export interface GoogleTokenRequest {
  idToken: string;
}

export interface GithubTokenRequest {
  accessToken: string;
}

export interface AppleTokenRequest {
  idToken: string;
  authorizationCode?: string;
}

export interface RecoveryRequest {
  email: string;
}

export interface VerifyRecoveryRequest {
  email: string;
  code: string;
}

export interface LogoutRequest {
  accessToken?: string;
  refreshToken?: string;
}

export interface RefreshTokenRequest {
  refreshToken?: string;
}

export interface UserData {
  id: number;
  email: string;
  name: string;
  lastName: string;
  userType: string;
  balance: number;
  companyName?: string;
  emailVerified: boolean;
  isAdmin: boolean;
  isExonerated?: boolean;
  accountStatusId?: number;
  companyNit?: string;
  companyAddress?: string;
  companyPhone?: string;
}

export interface RegisterResponse {
  message: string;
}

export interface AuthResponse {
  accessToken?: string;
  refreshToken?: string;
  expiresIn?: number;
  user: UserData;
}

export interface VerifyRecoveryResponse {
  valid: boolean;
}

export interface VerifyEmailRequest {
  email: string;
  code: string;
}

export interface VerifyEmailResponse {
  verified: boolean;
}

export interface ResetPasswordRequest {
  email: string;
  code: string;
  newPassword: string;
}

export interface ResetPasswordResponse {
  success: boolean;
}

export interface UpdateProfileRequest {
  name: string;
  lastName: string;
  userType?: string;
  companyName?: string;
  companyNit?: string;
  companyAddress?: string;
  companyPhone?: string;
  deleteCompany?: boolean;
}
