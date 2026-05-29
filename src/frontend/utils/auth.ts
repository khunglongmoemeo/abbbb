export type UserRole = 'manager' | 'student';

export interface AuthUser {
  id: number;
  full_name: string;
  email: string;
  username: string;
  role: UserRole;
  student_code?: string | null;
  phone?: string | null;
}

export const TOKEN_KEY = 'token';

export const getCurrentUser = (): AuthUser | null => {
  const user = localStorage.getItem('user');

  if (!user) {
    return null;
  }

  try {
    return JSON.parse(user);
  } catch {
    return null;
  }
};

export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

export const setToken = (token: string) => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
};

export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem('user');
};

export const isAuthenticated = () => {
  return !!getToken();
};

export const redirectByRole = (role: UserRole) => {
  if (role === 'manager') {
    return '/manager';
  }

  return '/student';
};