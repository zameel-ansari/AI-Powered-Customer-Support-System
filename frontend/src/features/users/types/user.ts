export interface User {
  id: string;
  fullName: string;
  email: string;
  isActive: boolean;
  roles: string[];
}

export interface CreateUserRequest {
  fullName: string;
  email: string;
  password: string;
  role: string;
}