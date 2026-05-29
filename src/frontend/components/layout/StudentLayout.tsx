import { Layout } from 'antd'

import StudentHeader from './StudentHeader'
import StudentSidebar from './StudentSidebar'

interface Props {
  children: React.ReactNode
}

const StudentLayout = ({
  children,
}: Props) => {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <StudentSidebar />

      <Layout>
        <StudentHeader />

        <Layout.Content
          style={{
            padding: 24,
            background: '#f5f5f5',
          }}
        >
          {children}
        </Layout.Content>
      </Layout>
    </Layout>
  )
}

export default StudentLayout