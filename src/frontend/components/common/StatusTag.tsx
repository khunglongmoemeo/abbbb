import { Tag } from 'antd'

interface Props {
  status?: string
}

const StatusTag = ({
  status,
}: Props) => {
  const mapStatus = () => {
    switch (status) {
      case 'DRAFT':
        return {
          color: 'default',
          text: 'Nháp',
        }

      case 'PENDING':
        return {
          color: 'processing',
          text: 'Chờ duyệt',
        }

      case 'APPROVED':
        return {
          color: 'success',
          text: 'Đã duyệt',
        }

      case 'REJECTED':
        return {
          color: 'error',
          text: 'Từ chối',
        }

      default:
        return {
          color: 'default',
          text: 'Không xác định',
        }
    }
  }

  const current = mapStatus()

  return (
    <Tag color={current.color}>
      {current.text}
    </Tag>
  )
}

export default StatusTag