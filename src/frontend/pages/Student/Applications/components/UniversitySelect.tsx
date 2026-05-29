import { Select } from 'antd';

export default function UniversitySelect(props: any) {
  const { universities, value, onChange } = props;

  return (
    <Select
      placeholder="Chọn trường"
      value={value}
      onChange={onChange}
      style={{ width: '100%' }}
    >
      {universities.map((item: any) => (
        <Select.Option key={item.id} value={item.id}>
          {item.name}
        </Select.Option>
      ))}
    </Select>
  );
}