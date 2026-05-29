import { Select } from 'antd';

export default function CombinationSelect(props: any) {
  const { combinations, value, onChange } = props;

  return (
    <Select
      placeholder="Chọn tổ hợp"
      value={value}
      onChange={onChange}
      style={{ width: '100%' }}
    >
      {combinations.map((item: any) => (
        <Select.Option key={item.id} value={item.id}>
          {item.code}
        </Select.Option>
      ))}
    </Select>
  );
}