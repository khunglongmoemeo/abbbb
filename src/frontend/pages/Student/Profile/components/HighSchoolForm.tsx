import { Col, Form, Input, Row } from 'antd';

export default function HighSchoolForm(props: any) {
  const { disabled } = props;

  return (
    <Row gutter={16}>
      <Col span={8}>
        <Form.Item
          label="Trường lớp 10"
          name="grade10School"
        >
          <Input disabled={disabled} />
        </Form.Item>
      </Col>

      <Col span={8}>
        <Form.Item
          label="Trường lớp 11"
          name="grade11School"
        >
          <Input disabled={disabled} />
        </Form.Item>
      </Col>

      <Col span={8}>
        <Form.Item
          label="Trường lớp 12"
          name="grade12School"
        >
          <Input disabled={disabled} />
        </Form.Item>
      </Col>
    </Row>
  );
}