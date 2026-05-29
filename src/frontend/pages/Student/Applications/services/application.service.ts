import request from '@/services/request';

export async function getUniversities() {
  return request('/api/universities');
}

export async function getMajors(universityId: number) {
  return request(`/api/majors?universityId=${universityId}`);
}

export async function getCombinations(majorId: number) {
  return request(`/api/combinations?majorId=${majorId}`);
}

export async function createApplication(data: any) {
  return request('/api/applications', {
    method: 'POST',
    data,
  });
}

export async function getMyApplications() {
  return request('/api/applications/my');
}