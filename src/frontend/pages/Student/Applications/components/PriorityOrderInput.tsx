import { InputNumber } from 'antd';

export default function PriorityOrderInput(props: any) {
  return (
    <InputNumber
      min={1}
      style={{ width: '100%' }}
      placeholder="Thứ tự nguyện vọng"
      {...props}
    />
  );
}