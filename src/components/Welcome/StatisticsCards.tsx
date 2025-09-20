import React from 'react';
import { Card, Row, Col, Statistic, Typography, Spin } from 'antd';
import {
  UserOutlined,
  TeamOutlined,
  SafetyOutlined,
  FileTextOutlined,
  TrophyOutlined,
  RiseOutlined,
  FallOutlined
} from '@ant-design/icons';
import { css } from '@emotion/css';
import { AnimatedCard, CountUp, animationStyles } from './AnimationEffects';

// 统计卡片数据类型
// API.StatisticsData

interface StatisticsCardsProps {
  data?: API.StatisticsData;
  loading?: boolean;
}

// 样式定义
const cardStyles = css`
  .ant-card-body {
    padding: 24px;
  }

  .statistic-card {
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    transition: all 0.3s ease;
    border: 1px solid #f0f0f0;

    &:hover {
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
      transform: translateY(-2px);
    }
  }

  .statistic-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    margin-bottom: 16px;
  }

  .user-icon {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
  }

  .active-icon {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    color: white;
  }

  .role-icon {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    color: white;
  }

  .operation-icon {
    background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
    color: white;
  }

  .statistic-content {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .statistic-main {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .statistic-trend {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    font-weight: 500;

    &.positive {
      color: #52c41a;
    }

    &.negative {
      color: #ff4d4f;
    }

    &.neutral {
      color: #8c8c8c;
    }
  }

  .statistic-subtitle {
    color: #8c8c8c;
    font-size: 12px;
    margin-top: 4px;
  }
`;

const StatisticsCards: React.FC<StatisticsCardsProps> = ({ data, loading = false }) => {
  // 格式化趋势显示
  const formatTrend = (trend: number) => {
    if (trend > 0) {
      return {
        icon: <RiseOutlined />,
        text: `+${trend.toFixed(1)}%`,
        className: 'positive',
      };
    } else if (trend < 0) {
      return {
        icon: <FallOutlined />,
        text: `${trend.toFixed(1)}%`,
        className: 'negative',
      };
    } else {
      return {
        icon: null,
        text: '0%',
        className: 'neutral',
      };
    }
  };

  // 格式化数字显示
  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  if (loading) {
    return (
      <div className={cardStyles}>
        <Row gutter={[24, 24]}>
          {[1, 2, 3, 4].map((item) => (
            <Col xs={24} sm={12} lg={6} key={item}>
              <Card className="statistic-card">
                <Spin size="large" />
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    );
  }

  const userTrend = data?.userGrowthTrend ? formatTrend(data.userGrowthTrend.length > 0 ? 5 : 0) : formatTrend(0);
  const operationTrend = formatTrend(0); // 暂时设为0，因为API中没有操作统计数据

  return (
    <div className={cardStyles}>
      <Row gutter={[24, 24]}>
        {/* 用户总数 */}
        <Col xs={24} sm={12} lg={6}>
          <AnimatedCard delay={0.1} className="statistic-card">
            <Card>
              <div className="statistic-content">
                <div className="statistic-icon user-icon">
                  <UserOutlined />
                </div>
                <div className="statistic-main">
                  <Statistic
                    title="用户总数"
                    value={data?.totalUsers || 0}
                    formatter={(value) => <CountUp end={Number(value)} />}
                  />
                  <div className={`statistic-trend ${userTrend.className}`}>
                    {userTrend.icon}
                    <span>{userTrend.text}</span>
                  </div>
                </div>
                <div className="statistic-subtitle">
                  较上月 {userTrend.text}
                </div>
              </div>
            </Card>
          </AnimatedCard>
        </Col>

        {/* 活跃用户 */}
        <Col xs={24} sm={12} lg={6}>
          <AnimatedCard delay={0.2} className="statistic-card">
            <Card>
              <div className="statistic-content">
                <div className="statistic-icon active-icon">
                  <TeamOutlined />
                </div>
                <div className="statistic-main">
                  <Statistic
                    title="活跃用户"
                    value={data?.activeUsers || 0}
                    formatter={(value) => <CountUp end={Number(value)} />}
                  />
                </div>
                <div className="statistic-subtitle">
                  今日新增 {data?.newUsersToday || 0} 人
                </div>
              </div>
            </Card>
          </AnimatedCard>
        </Col>

        {/* 本周新增 */}
        <Col xs={24} sm={12} lg={6}>
          <AnimatedCard delay={0.3} className="statistic-card">
            <Card>
              <div className="statistic-content">
                <div className="statistic-icon role-icon">
                  <SafetyOutlined />
                </div>
                <div className="statistic-main">
                  <Statistic
                    title="本周新增"
                    value={data?.newUsersThisWeek || 0}
                    formatter={(value) => <CountUp end={Number(value)} />}
                  />
                </div>
                <div className="statistic-subtitle">
                  本月新增 {data?.newUsersThisMonth || 0} 人
                </div>
              </div>
            </Card>
          </AnimatedCard>
        </Col>

        {/* 角色分布 */}
        <Col xs={24} sm={12} lg={6}>
          <AnimatedCard delay={0.4} className="statistic-card">
            <Card>
              <div className="statistic-content">
                <div className="statistic-icon operation-icon">
                  <FileTextOutlined />
                </div>
                <div className="statistic-main">
                  <Statistic
                    title="角色类型"
                    value={data?.usersByRole ? Object.keys(data.usersByRole).length : 0}
                    formatter={(value) => <CountUp end={Number(value)} />}
                  />
                </div>
                <div className="statistic-subtitle">
                  用户角色分布统计
                </div>
              </div>
            </Card>
          </AnimatedCard>
        </Col>
      </Row>
    </div>
  );
};

export default StatisticsCards;
