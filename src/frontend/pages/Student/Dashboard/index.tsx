
import {
  Card,
  Col,
  Progress,
  Row,
  Statistic,
  Tag,
  Timeline,
} from 'antd';

import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  FileTextOutlined,
  TrophyOutlined,
} from '@ant-design/icons';

import styles from './index.less';

export default function DashboardPage() {
  const profileCompleted = 80;

  const applicationCount = 3;

  const admissionScore = 27;

  const status: string = 'PENDING';

  const getStatusColor = () => {
    switch (status) {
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
    <div className={styles.page}>
      {/* Welcome */}
      <Card className={styles.welcomeCard}>
        <h2>
          Xin chào sinh viên 👋
        </h2>

        <p>
          Chào mừng bạn đến với hệ thống tuyển sinh trực tuyến.
        </p>
      </Card>

      {/* Statistics */}
      <Row
        gutter={16}
        className={styles.statsRow}
      >
        <Col span={6}>
          <Card className={styles.statCard}>
            <Statistic
              title="Tiến độ hồ sơ"
              value={profileCompleted}
              suffix="%"
              prefix={<FileTextOutlined />}
            />

            <div className={styles.statValue}>
              <Progress percent={profileCompleted} />
            </div>
          </Card>
        </Col>

        <Col span={6}>
          <Card className={styles.statCard}>
            <Statistic
              title="Nguyện vọng"
              value={applicationCount}
              prefix={<TrophyOutlined />}
            />
          </Card>
        </Col>

        <Col span={6}>
          <Card className={styles.statCard}>
            <Statistic
              title="Điểm xét tuyển"
              value={admissionScore}
              prefix={<CheckCircleOutlined />}
            />
          </Card>
        </Col>

        <Col span={6}>
          <Card className={styles.statCard}>
            <div className={styles.statusBox}>
              <ClockCircleOutlined />

              <div>
                <div>Trạng thái hồ sơ</div>

                <Tag color={getStatusColor()}>
                  {status}
                </Tag>
              </div>
            </div>
          </Card>
        </Col>
      </Row>

      {/* Timeline + Notice */}
      <Row gutter={16}>
        <Col span={12}>
          <Card
            title="Tiến trình tuyển sinh"
            className={styles.section}
          >
            <Timeline>
              <Timeline.Item color="green">
                Đăng ký tài khoản
              </Timeline.Item>

              <Timeline.Item color="green">
                Khai báo hồ sơ
              </Timeline.Item>

              <Timeline.Item color="blue">
                Chờ xét tuyển
              </Timeline.Item>

              <Timeline.Item color="gray">
                Có kết quả
              </Timeline.Item>
            </Timeline>
          </Card>
        </Col>

        <Col span={12}>
          <Card
            title="Thông báo"
            className={styles.section}
          >
            <div className={styles.noticeItem}>
              Hạn nộp hồ sơ: 30/08/2026
            </div>

            <div className={styles.noticeItem}>
              Hồ sơ đang chờ xét duyệt
            </div>

            <div className={styles.noticeItem}>
              Vui lòng kiểm tra thông tin cá nhân
            </div>
          </Card>
        </Col>
      </Row>

      {/* Deadline */}
      <Card>
        <h3>
          Deadline tuyển sinh
        </h3>

        <p className={styles.deadlineText}>
          Hệ thống sẽ khóa nộp hồ sơ sau ngày
          {' '}
          30/08/2026
        </p>
      </Card>
    </div>
  );
}
