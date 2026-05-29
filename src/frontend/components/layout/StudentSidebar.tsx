import { Layout, Menu } from 'antd'

import {
  DashboardOutlined,
  UserOutlined,
  FileTextOutlined,
  TrophyOutlined,
} from '@ant-design/icons'

import { history, useLocation } from 'umi'

const { Sider } = Layout

const StudentSidebar = () => {
  const location = useLocation()

  const menus = [
    {
      key: '/student/dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: '/student/profile',
      icon: <UserOutlined />,
      label: 'Hồ sơ',
    },
    {
      key: '/student/applications',
      icon: <FileTextOutlined />,
      label: 'Nguyện vọng',
    },
    {
      key: '/student/result',
      icon: <TrophyOutlined />,
      label: 'Kết quả',
    },
  ]

  return (
    <Sider width={240}>
      <div
        style={{
          height: 64,
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 700,
          fontSize: 18,
        }}
      >
        STUDENT
      </div>

      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menus}
        onClick={({ key }) => {
          history.push(key)
        }}
      />
    </Sider>
  )
}

export default StudentSidebar