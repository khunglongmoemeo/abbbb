import { Button } from 'antd';

export default function SubmitProfileButton(props: any) {
  return (
    <Button
      type="primary"
      danger
      {...props}
    >
      Submit Hồ sơ
    </Button>
  );
}