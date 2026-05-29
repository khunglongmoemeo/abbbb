import request from '@/services/request';

export async function getMyResult() {
  return request('/api/result/my');
}