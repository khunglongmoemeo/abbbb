import { Card, Tag } from 'antd';

export default function ResultStatusCard(props: any) {
  const { result } = props;

  const getColor = () => {
    switch (result?.status) {
      case 'APPROVED':
        return 'success';

      case 'REJECTED':
        return 'error';

      case 'PENDING':
        return 'processing';

      default:
        return 'default';
    }
  };

  return (
    <Card title="Trạng thái xét tuyển">
      <Tag color={getColor()}>
        {result?.status || 'DRAFT'}
      </Tag>

      <p>
        Điểm xét tuyển:
        {' '}
        {result?.admissionScore || 0}
      </p>
    </Card>
  );
}