import request from './request';

export async function getCombinations(
  majorId: number,
) {
  return request(
    `/api/combinations?majorId=${majorId}`,
  );
}