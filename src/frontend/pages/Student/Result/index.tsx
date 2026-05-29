import { Spin } from 'antd';

import styles from './index.less';

import useResult from './hooks/useResult';

import ResultStatusCard from './components/ResultStatusCard';
import RejectReasonAlert from './components/RejectReasonAlert';

export default function ResultPage() {
  const {
    result,
    loading,
  } = useResult();

  if (loading) {
    return <Spin />;
  }

  return (
    <div className={styles.page}>
      <div className={styles.section}>
        <ResultStatusCard result={result} />
      </div>

      <div className={styles.section}>
        <RejectReasonAlert
          reason={result?.rejectReason}
        />
      </div>
    </div>
  );
}