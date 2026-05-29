import { Col, Form, Input, Row, Select } from 'antd';

export default function PersonalInfoForm(props: any) {
  const { disabled } = props;

  return (
    <Row gutter={16}>
      <Col span={12}>
        <Form.Item
          label="Họ và tên"
          name="fullName"
          rules={[{ required: true }]}
        >
          <Input disabled={disabled} />
        </Form.Item>
      </Col>

      <Col span={12}>
        <Form.Item
          label="Giới tính"
          name="gender"
          rules={[{ required: true }]}
        >
          <Select disabled={disabled}>
            <Select.Option value="MALE">
              Nam
            </Select.Option>

            <Select.Option value="FEMALE">
              Nữ
            </Select.Option>
          </Select>
        </Form.Item>
      </Col>

      <Col span={12}>
        <Form.Item
          label="CCCD"
          name="cccd"
          rules={[
            { required: true },
            {
              pattern: /^\d{12}$/,
              message: 'CCCD phải gồm 12 số',
            },
          ]}
        >
          <Input disabled={disabled} />
        </Form.Item>
      </Col>

      <Col span={12}>
        <Form.Item
          label="Số điện thoại"
          name="phone"
          rules={[
            { required: true },
            {
              pattern: /^\d{10}$/,
              message: 'Số điện thoại phải gồm 10 số',
            },
          ]}
        >
          <Input disabled={disabled} />
        </Form.Item>
      </Col>

      <Col span={24}>
        <Form.Item
          label="Địa chỉ"
          name="address"
          rules={[{ required: true }]}
        >
          <Input disabled={disabled} />
        </Form.Item>
      </Col>
    </Row>
  );
}