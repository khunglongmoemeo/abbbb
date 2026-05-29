import { Typography, Space } from 'antd'

const { Title, Text } = Typography

interface Props {
  title: string
  subtitle?: string
  extra?: React.ReactNode
}

const PageHeader = ({
  title,
  subtitle,
  extra,
}: Props) => {
  return (
    <div
      style={{
        marginBottom: 24,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      <Space direction="vertical" size={0}>
        <Title level={3} style={{ margin: 0 }}>
          {title}
        </Title>

        {subtitle && (
          <Text type="secondary">
            {subtitle}
          </Text>
        )}
      </Space>

      {extra}
    </div>
  )
}

export default PageHeader