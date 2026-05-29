import request from './request';

export async function getMajors(
  universityId: number,
) {
  return request(
    `/api/majors?universityId=${universityId}`,
  );
}