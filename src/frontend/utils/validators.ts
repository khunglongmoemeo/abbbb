export const isValidCCCD = (
  value: string
) => {
  return /^\d{12}$/.test(value)
}

export const isValidPhone = (
  value: string
) => {
  return /^\d{10}$/.test(value)
}

export const isValidScore = (
  value: number
) => {
  return value >= 0 && value <= 10
}

export const isRequired = (
  value: any
) => {
  return (
    value !== undefined &&
    value !== null &&
    value !== ''
  )
}