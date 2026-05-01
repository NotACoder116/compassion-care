export type User = {
  id: string;
  email: string;
  name: string;
  role: 'client' | 'nurse' | 'admin';
};

export type AuthState = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
};

export type LoginCredentials = {
  email: string;
  password: string;
};

export type LoginResponse = {
  user: User;
  token: string;
};

