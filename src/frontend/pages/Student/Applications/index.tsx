import {
  Button,
  Card,
  Col,
  Form,
  Row,
} from 'antd';

import UniversitySelect from './components/UniversitySelect';
import MajorSelect from './components/MajorSelect';
import CombinationSelect from './components/CombinationSelect';
import PriorityOrderInput from './components/PriorityOrderInput';
import ApplicationsList from './components/ApplicationsList';

import useApplications from './hooks/useApplications';

export default function ApplicationsPage() {
  const [form] = Form.useForm();

  const {
    universities,
    majors,
    combinations,
    applications,

    loadMajors,
    loadCombinations,
    addApplication,
  } = useApplications();

  const onFinish = async (values: any) => {
    await addApplication(values);

    form.resetFields();
  };

  return (
    <Card title="Đăng ký nguyện vọng">
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              label="Trường"
              name="universityId"
              rules={[{ required: true }]}
            >
              <UniversitySelect
                universities={universities}
                onChange={(value: number) => {
                  loadMajors(value);
                }}
              />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              label="Ngành"
              name="majorId"
              rules={[{ required: true }]}
            >
              <MajorSelect
                majors={majors}
                onChange={(value: number) => {
                  loadCombinations(value);
                }}
              />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              label="Tổ hợp"
              name="combinationId"
              rules={[{ required: true }]}
            >
              <CombinationSelect combinations={combinations} />
            </Form.Item>
          </Col>

          <Col span={12}>
            <Form.Item
              label="Thứ tự nguyện vọng"
              name="priorityOrder"
              rules={[{ required: true }]}
            >
              <PriorityOrderInput />
            </Form.Item>
          </Col>
        </Row>

        <Button type="primary" htmlType="submit">
          Thêm nguyện vọng
        </Button>
      </Form>

      <div style={{ marginTop: 24 }}>
        <ApplicationsList data={applications} />
      </div>
    </Card>
  );
}