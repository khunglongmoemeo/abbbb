import { Button } from 'antd'

interface Props {
  loading?: boolean
  disabled?: boolean
  text?: string
  onClick?: () => void
}

const SubmitButton = ({
  loading,
  disabled,
  text = 'Lưu',
  onClick,
}: Props) => {
  return (
    <Button
      type="primary"
      htmlType="submit"
      loading={loading}
      disabled={disabled}
      onClick={onClick}
    >
      {text}
    </Button>
  )
}

export default SubmitButton