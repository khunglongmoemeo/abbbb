import {
  Button,
  Card,
  Form,
  message,
} from 'antd';

import styles from './index.less';

import PersonalInfoForm from './components/PersonalInfoForm';
import HighSchoolForm from './components/HighSchoolForm';
import ScoreForm from './components/ScoreForm';
import UploadDocuments from './components/UploadDocuments';
import SubmitProfileButton from './components/SubmitProfileButton';

import useProfile from './hooks/useProfile';

import { canEditProfile } from './utils/profile.helper';

export default function ProfilePage() {
  const [form] = Form.useForm();

  const {
    profile,
    loading,

    saveProfile,
    submitMyProfile,
  } = useProfile();

  const editable = canEditProfile(profile?.status);

  const onFinish = async (values: any) => {
    await saveProfile(values);

    message.success('Lưu hồ sơ thành công');
  };

  return (
    <div className={styles.page}>
      <Card title="Hồ sơ tuyển sinh">
        <Form
          form={form}
          layout="vertical"
          initialValues={profile}
          onFinish={onFinish}
        >
          <div className={styles.section}>
            <PersonalInfoForm disabled={!editable} />
          </div>

          <div className={styles.section}>
            <HighSchoolForm disabled={!editable} />
          </div>

          <div className={styles.section}>
            <ScoreForm disabled={!editable} />
          </div>

          <div className={styles.section}>
            <UploadDocuments disabled={!editable} />
          </div>

          <div className={styles.actions}>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              disabled={!editable}
            >
              Lưu hồ sơ
            </Button>

            <SubmitProfileButton
              onClick={submitMyProfile}
              disabled={!editable}
            />
          </div>
        </Form>
      </Card>
    </div>
  );
}