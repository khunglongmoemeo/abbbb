import { Table } from 'antd';

export default function ApplicationsList(props: any) {
  const { data } = props;

  const columns = [
    {
      title: 'Trường',
      dataIndex: 'universityName',
    },
    {
      title: 'Ngành',
      dataIndex: 'majorName',
    },
    {
      title: 'Tổ hợp',
      dataIndex: 'combinationCode',
    },
    {
      title: 'Thứ tự',
      dataIndex: 'priorityOrder',
    },
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={data}
      pagination={false}
    />
  );
}