import React from 'react';
import { Card, Typography, Alert } from 'antd';
import { createStyles } from 'antd-style';

const { Title } = Typography;

const useStyles = createStyles(({ token }) => ({
  container: {
    padding: '24px',
    backgroundColor: token.colorBgLayout,
    minHeight: '100vh',
  },
  card: {
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
}));

const AccountSettings: React.FC = () => {
  const { styles } = useStyles();

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <Title level={2}>个人设置</Title>
        <Alert
          message="功能开发中"
          description="个人设置功能正在开发中，敬请期待。目前您可以在个人中心查看您的基本信息。"
          type="info"
          showIcon
        />
      </Card>
    </div>
  );
};

export default AccountSettings;