import {
  Layout,
  Space,
  Typography,
  Avatar,
  Dropdown,
  Menu,
} from 'antd';

import {
  UserOutlined,
  LogoutOutlined,
} from '@ant-design/icons';

import { useHistory } from 'react-router-dom';

const { Header } = Layout;
const { Text } = Typography;

const StudentHeader = () => {
  const history = useHistory();

  const handleLogout = () => {
    localStorage.removeItem('token');

    history.push('/student/login');
  };

  const menu = (
    <Menu>
      <Menu.Item
        key="logout"
        icon={<LogoutOutlined />}
        onClick={handleLogout}
      >
        Đăng xuất
      </Menu.Item>
    </Menu>
  );

  return (
    <Header
      style={{
        background: '#fff',
        padding: '0 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid #f0f0f0',
      }}
    >
      <Text strong>
        Hệ thống tuyển sinh
      </Text>

      <Dropdown
        overlay={menu}
        placement="bottomRight"
      >
        <Space style={{ cursor: 'pointer' }}>
          <Avatar icon={<UserOutlined />} />

          <Text>Sinh viên</Text>
        </Space>
      </Dropdown>
    </Header>
  );
};

export default StudentHeader;