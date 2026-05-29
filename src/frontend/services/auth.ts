import request from './request';

export interface LoginPayload {
	username: string;
	password: string;
}

export interface RegisterPayload {
	fullName: string;
	email: string;
	username: string;
	password: string;
	studentCode?: string;
	phone?: string;
}

export async function login(data: LoginPayload) {
	return request('/api/auth/login', {
		method: 'POST',
		data,
	});
}

export async function register(data: RegisterPayload) {
	return request('/api/auth/register', {
		method: 'POST',
		data,
	});
}

export async function forgotPassword(email: string) {
	return request('/api/auth/forgot-password', {
		method: 'POST',
		data: { email },
	});
}

export async function resetPassword(
	token: string,
	newPassword: string
) {
	return request('/api/auth/reset-password', {
		method: 'POST',
		data: {
			token,
			newPassword,
		},
	});
}

export function logout() {
	localStorage.removeItem('token');
}