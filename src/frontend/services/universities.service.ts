import request from './request';

export async function getUniversities() {
  return request('/api/universities');
}