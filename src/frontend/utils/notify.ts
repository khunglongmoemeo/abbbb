import { notification } from 'antd'

export const notifySuccess = (
  message: string,
  description?: string
) => {
  notification.success({
    message,
    description
  })
}

export const notifyError = (
  message: string,
  description?: string
) => {
  notification.error({
    message,
    description
  })
}

export const notifyWarning = (
  message: string,
  description?: string
) => {
  notification.warning({
    message,
    description
  })
}