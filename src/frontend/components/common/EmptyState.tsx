import { Empty } from 'antd'

interface Props {
  description?: string
}

const EmptyState = ({
  description = 'Không có dữ liệu',
}: Props) => {
  return (
    <Empty
      description={description}
      image={Empty.PRESENTED_IMAGE_SIMPLE}
    />
  )
}

export default EmptyState