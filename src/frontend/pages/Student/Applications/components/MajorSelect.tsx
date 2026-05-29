import { Select } from 'antd';

export default function MajorSelect(props: any) {
  const { majors, value, onChange } = props;

  return (
    <Select
      placeholder="Chọn ngành"
      value={value}
      onChange={onChange}
      style={{ width: '100%' }}
    >
      {majors.map((item: any) => (
        <Select.Option key={item.id} value={item.id}>
          {item.name}
        </Select.Option>
      ))}
    </Select>
  );
}