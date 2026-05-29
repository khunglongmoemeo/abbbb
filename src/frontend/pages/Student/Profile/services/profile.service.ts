import request from '@/services/request';

export async function getMyProfile() {
  return request('/api/profile/me');
}

export async function updateProfile(data: any) {
  return request('/api/profile', {
    method: 'PUT',
    data,
  });
}

export async function submitProfile() {
  return request('/api/profile/submit', {
    method: 'POST',
  });
}

export async function uploadFile(file: File) {
  const formData = new FormData();

  formData.append('file', file);

  return request('/api/upload', {
    method: 'POST',
    data: formData,
  });
}