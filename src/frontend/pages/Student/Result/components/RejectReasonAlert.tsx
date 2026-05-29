import { Alert } from 'antd';

export default function RejectReasonAlert(props: any) {
  const { reason } = props;

  if (!reason) {
    return null;
  }

  return (
    <Alert
      type="error"
      message="Lý do từ chối"
      description={reason}
      showIcon
    />
  );
}