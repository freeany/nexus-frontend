import React from 'react';
import { Card, Skeleton, Row, Col, Space } from 'antd';
import { createStyles } from 'antd-style';

const useStyles = createStyles(({ token }) => ({
  container: {
    padding: '24px',
    backgroundColor: token.colorBgLayout,
    minHeight: '100vh',
  },
  card: {
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '16px',
  },
  profileHeader: {
    textAlign: 'center',
    padding: '32px 24px',
    background: `linear-gradient(135deg, ${token.colorPrimary} 0%, ${token.colorPrimaryHover} 100%)`,
    borderRadius: '12px 12px 0 0',
  },
  avatarSkeleton: {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    margin: '0 auto 16px',
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
}));

export interface LoadingSkeletonProps {
  /** 是否显示头像区域 */
  showAvatar?: boolean;
  /** 卡片数量 */
  cardCount?: number;
}

const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  showAvatar = true,
  cardCount = 3,
}) => {
  const { styles } = useStyles();

  return (
    <div className={styles.container}>
      <Row gutter={[24, 24]}>
        {/* 左侧用户信息骨架 */}
        <Col xs={24} lg={8}>
          {showAvatar && (
            <div className={styles.card} style={{ padding: 0, overflow: 'hidden' }}>
              <div className={styles.profileHeader}>
                <div className={styles.avatarSkeleton} />
                <Skeleton.Input 
                  active 
                  size="small" 
                  style={{ 
                    width: '120px', 
                    marginBottom: '8px',
                    backgroundColor: 'rgba(255,255,255,0.3)'
                  }} 
                />
                <Skeleton.Input 
                  active 
                  size="small" 
                  style={{ 
                    width: '160px',
                    backgroundColor: 'rgba(255,255,255,0.3)'
                  }} 
                />
              </div>
              
              <div style={{ padding: '24px' }}>
                <Skeleton active paragraph={{ rows: 4 }} />
              </div>
            </div>
          )}
          
          {/* 进度卡片骨架 */}
          <Card className={styles.card}>
            <Skeleton active paragraph={{ rows: 2 }} />
          </Card>
        </Col>

        {/* 右侧信息卡片骨架 */}
        <Col xs={24} lg={16}>
          <Space direction="vertical" size="middle" style={{ width: '100%' }}>
            {Array.from({ length: cardCount }, (_, index) => (
              <Card key={index} className={styles.card}>
                <Skeleton active title paragraph={{ rows: 4 }} />
              </Card>
            ))}
          </Space>
        </Col>
      </Row>
    </div>
  );
};

export default LoadingSkeleton;