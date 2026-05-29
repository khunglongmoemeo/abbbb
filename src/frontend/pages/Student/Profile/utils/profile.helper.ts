export function calculateTotalScore(
  s1: number,
  s2: number,
  s3: number,
) {
  return Number(s1 || 0)
    + Number(s2 || 0)
    + Number(s3 || 0);
}

export function calculateAdmissionScore(
  totalScore: number,
  priority = 0,
) {
  return totalScore + priority;
}

export function canEditProfile(status?: string) {
  return (
    status === 'DRAFT'
    || status === 'REJECTED'
    || !status
  );
}