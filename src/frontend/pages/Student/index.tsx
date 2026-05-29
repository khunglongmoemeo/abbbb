import React from 'react';

import {
  DashboardOutlined,
  FileTextOutlined,
  ProfileOutlined,
  TrophyOutlined,
} from '@ant-design/icons';

import {
  Layout,
  Menu,
  Dropdown,
  Space,
} from 'antd';

import {
  Link,
  useHistory,
  useLocation,
} from 'react-router-dom';

import styles from './index.less';

const { Header, Sider, Content } = Layout;

interface Props {
  children?: React.ReactNode;
}

export default function StudentLayout(
  props: Props
) {
  const history = useHistory();

  const location = useLocation();

  const logout = () => {
    localStorage.removeItem('token');

    history.push('/login');
  };

  const menu = (
    <Menu>
      <Menu.Item
        key="logout"
        onClick={logout}
      >
        Đăng xuất
      </Menu.Item>
    </Menu>
  );

  const items = [
    {
      key: '/student/dashboard',
      icon: <DashboardOutlined />,
      label: (
        <Link to="/student/dashboard">
          Dashboard
        </Link>
      ),
    },

    {
      key: '/student/profile',
      icon: <ProfileOutlined />,
      label: (
        <Link to="/student/profile">
          Hồ sơ
        </Link>
      ),
    },

    {
      key: '/student/applications',
      icon: <TrophyOutlined />,
      label: (
        <Link to="/student/applications">
          Nguyện vọng
        </Link>
      ),
    },

    {
      key: '/student/result',
      icon: <FileTextOutlined />,
      label: (
        <Link to="/student/result">
          Kết quả
        </Link>
      ),
    },
  ];

  return (
    <Layout className={styles.layout}>
      <Sider>
        <div className={styles.logo}>
          Admission System
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={items}
        />
      </Sider>

      <Layout>
        <Header className={styles.header}>
          <Dropdown overlay={menu}>
            <Space style={{ cursor: 'pointer' }}>
              Student
            </Space>
          </Dropdown>
        </Header>

        <Content className={styles.content}>
          {props.children}
        </Content>
      </Layout>
    </Layout>
  );
}