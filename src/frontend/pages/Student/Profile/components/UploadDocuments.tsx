import { Upload } from 'antd';
import { UploadOutlined } from '@ant-design/icons';

export default function UploadDocuments(props: any) {
  const { disabled } = props;

  return (
    <Upload disabled={disabled}>
      <button type="button">
        <UploadOutlined />
        Upload File
      </button>
    </Upload>
  );
}