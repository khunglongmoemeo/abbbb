
import {
  Button,
  Card,
  Form,
  Input,
  message,
} from 'antd';

import { useHistory } from 'react-router-dom';

import request from '@/services/request';

import styles from './index.less';

export default function RegisterPage() {
  const history = useHistory();

  const onFinish = async (values: any) => {
    try {
      await request('/api/auth/register', {
        method: 'POST',
        data: values,
      });

      message.success('Đăng ký thành công');

      history.push('/login');
    } catch (error) {
      message.error('Đăng ký thất bại');
    }
  };

  return (
    <div className={styles.page}>
      <Card
        title="Đăng ký tài khoản"
        className={styles.card}
      >
        <Form
          layout="vertical"
          onFinish={onFinish}
        >
          <Form.Item
            label="Họ và tên"
            name="fullName"
            rules={[{ required: true }]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true },
              { type: 'email' },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item
            label="Mật khẩu"
            name="password"
            rules={[
              { required: true },
              { min: 6 },
            ]}
          >
            <Input.Password />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
          >
            Đăng ký
          </Button>
        </Form>
      </Card>
    </div>
  );
}
