export interface ScorePayload {
  score_subject_1: number
  score_subject_2: number
  score_subject_3: number
  priority_score?: number
}

export const calculateTotalScore = (
  payload: ScorePayload
) => {
  return (
    payload.score_subject_1 +
    payload.score_subject_2 +
    payload.score_subject_3
  )
}

export const calculateAdmissionScore = (
  payload: ScorePayload
) => {
  return (
    calculateTotalScore(payload) +
    (payload.priority_score || 0)
  )
}