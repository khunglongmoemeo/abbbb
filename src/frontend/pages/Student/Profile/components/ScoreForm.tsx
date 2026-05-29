import { Col, Form, InputNumber, Row } from 'antd';

export default function ScoreForm(props: any) {
  const { disabled } = props;

  return (
    <Row gutter={16}>
      <Col span={8}>
        <Form.Item
          label="Môn 1"
          name="subject1"
        >
          <InputNumber
            min={0}
            max={10}
            style={{ width: '100%' }}
            disabled={disabled}
          />
        </Form.Item>
      </Col>

      <Col span={8}>
        <Form.Item
          label="Môn 2"
          name="subject2"
        >
          <InputNumber
            min={0}
            max={10}
            style={{ width: '100%' }}
            disabled={disabled}
          />
        </Form.Item>
      </Col>

      <Col span={8}>
        <Form.Item
          label="Môn 3"
          name="subject3"
        >
          <InputNumber
            min={0}
            max={10}
            style={{ width: '100%' }}
            disabled={disabled}
          />
        </Form.Item>
      </Col>
    </Row>
  );
}