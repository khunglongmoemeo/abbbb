import { Spin } from 'antd';

const AppLoading = () => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '300px',
        width: '100%',
      }}
    >
      <Spin size="large" />
    </div>
  );
};

export default AppLoading;