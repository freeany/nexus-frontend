import React from 'react';
import { Card, Skeleton, Row, Col } from 'antd';
import { css } from '@emotion/css';

// 样式定义
const skeletonStyles = css`
  .skeleton-card {
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    border: 1px solid #f0f0f0;
    margin-bottom: 24px;
  }
  
  .welcome-skeleton {
    background: linear-gradient(135deg, #f0f2f5 0%, #e6f7ff 100%);
    border-radius: 16px;
    padding: 32px;
    margin-bottom: 24px;
  }
  
  .skeleton-avatar {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.3);
    margin-right: 16px;
  }
  
  .skeleton-user-info {
    display: flex;
    align-items: center;
    margin-bottom: 16px;
  }
  
  .skeleton-text-group {
    flex: 1;
  }
  
  .statistics-skeleton {
    .ant-skeleton-content {
      .ant-skeleton-title {
        width: 60% !important;
        height: 20px !important;
        margin-bottom: 16px !important;
      }
      
      .ant-skeleton-paragraph {
        .ant-skeleton-paragraph-line {
          height: 40px !important;
          margin-bottom: 12px !important;
          
          &:nth-child(1) {
            width: 80% !important;
          }
          
          &:nth-child(2) {
            width: 60% !important;
          }
          
          &:nth-child(3) {
            width: 90% !important;
          }
        }
      }
    }
  }
  
  .activity-skeleton {
    .skeleton-activity-item {
      display: flex;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid #f0f0f0;
      
      &:last-child {
        border-bottom: none;
      }
    }
    
    .skeleton-activity-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: #f0f0f0;
      margin-right: 12px;
    }
    
    .skeleton-activity-content {
      flex: 1;
    }
  }
  
  .module-skeleton {
    .skeleton-module-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
    }
    
    .skeleton-module-item {
      height: 120px;
      border-radius: 8px;
      background: #f0f0f0;
    }
  }
  
  .health-skeleton {
    .skeleton-health-section {
      background: #fafafa;
      border-radius: 8px;
      padding: 20px;
      height: 200px;
    }
  }
`;

// 欢迎区域骨架屏
export const WelcomeSkeleton: React.FC = () => (
  <div className={skeletonStyles}>
    <div className="welcome-skeleton">
      <div className="skeleton-user-info">
        <div className="skeleton-avatar" />
        <div className="skeleton-text-group">
          <Skeleton.Input style={{ width: 200, height: 28, marginBottom: 8 }} active />
          <Skeleton.Input style={{ width: 120, height: 20 }} active />
        </div>
      </div>
      <Skeleton.Input style={{ width: 300, height: 16, marginBottom: 16 }} active />
      <Skeleton.Input style={{ width: 150, height: 16 }} active />
    </div>
  </div>
);

// 统计卡片骨架屏
export const StatisticsSkeleton: React.FC = () => (
  <div className={skeletonStyles}>
    <Row gutter={[24, 24]}>
      {[1, 2, 3, 4].map((item) => (
        <Col xs={24} sm={12} lg={6} key={item}>
          <Card className="skeleton-card">
            <Skeleton
              active
              title={{ width: '60%' }}
              paragraph={{ rows: 2, width: ['80%', '60%'] }}
              className="statistics-skeleton"
            />
          </Card>
        </Col>
      ))}
    </Row>
  </div>
);

// 快速操作骨架屏
export const QuickActionsSkeleton: React.FC = () => (
  <div className={skeletonStyles}>
    <Card className="skeleton-card" title={<Skeleton.Input style={{ width: 120 }} active />}>
      <Row gutter={[16, 16]}>
        {[1, 2, 3, 4].map((item) => (
          <Col xs={12} sm={8} lg={6} key={item}>
            <Skeleton.Button style={{ width: '100%', height: 80 }} active />
          </Col>
        ))}
      </Row>
    </Card>
  </div>
);

// 最近活动骨架屏
export const RecentActivitySkeleton: React.FC = () => (
  <div className={skeletonStyles}>
    <Card className="skeleton-card" title={<Skeleton.Input style={{ width: 120 }} active />}>
      <div className="activity-skeleton">
        {[1, 2, 3, 4, 5].map((item) => (
          <div key={item} className="skeleton-activity-item">
            <div className="skeleton-activity-avatar" />
            <div className="skeleton-activity-content">
              <Skeleton.Input style={{ width: '70%', height: 16, marginBottom: 8 }} active />
              <Skeleton.Input style={{ width: '40%', height: 14 }} active />
            </div>
          </div>
        ))}
      </div>
    </Card>
  </div>
);

// 完整页面骨架屏
export const WelcomePageSkeleton: React.FC = () => (
  <div className={skeletonStyles}>
    <WelcomeSkeleton />
    <StatisticsSkeleton />
    <Row gutter={[24, 24]}>
      <Col xs={24} lg={12}>
        <QuickActionsSkeleton />
      </Col>
      <Col xs={24} lg={12}>
        <RecentActivitySkeleton />
      </Col>
    </Row>
  </div>
);

export default WelcomePageSkeleton;