export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  enabled: boolean;
  createdTimestamp: number;
  roles: string[];
  nni?: string;
}

export interface UserSimple {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  nni?: string;
}

export interface CreateUserRequest {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  password: string;
  nni?: string;
  temporary?: boolean;
}

export interface UpdateUserRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
  enabled?: boolean;
  nni?: string;
}

export interface NniResponse {
  nni: string;
  hasNni: boolean;
  message?: string;
  fromKeycloak?: boolean;
}

export interface NniStatistics {
  totalUsers: number;
  usersWithNni: number;
  usersWithoutNni: number;
  validNnis: number;
  invalidNnis: number;
  uniqueNnis: number;
  nniList: string[];
}

export interface NniValidationResponse {
  nni: string;
  isValid: boolean;
  exists: boolean;
  associatedUser?: string;
  userId?: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface ResetPasswordRequest {
  newPassword: string;
  temporary: boolean;
}