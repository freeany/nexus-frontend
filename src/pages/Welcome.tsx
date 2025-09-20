import React, { useState, useEffect } from 'react';
import { PageContainer } from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { Row, Col, Typography, Avatar, Tag, Space, Divider, message } from 'antd';
import { UserOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { css } from '@emotion/css';
import StatisticsCards from '@/components/Welcome/StatisticsCards';
import QuickActions from '@/components/Welcome/QuickActions';
import RecentActivity, { type OperationLog } from '@/components/Welcome/RecentActivity';
import ErrorBoundary, { NetworkErrorDisplay } from '@/components/Welcome/ErrorBoundary';
import {
  WelcomePageSkeleton,
  WelcomeSkeleton,
  StatisticsSkeleton,
  QuickActionsSkeleton,
  RecentActivitySkeleton
} from '@/components/Welcome/LoadingSkeleton';
import {
  getUsersStatistics,
  getRecentActiveUsers,
} from '@/services/ant-design-pro/welcome';

const { Title, Text } = Typography;

// 样式定义
const welcomeStyles = css`
  .welcome-container {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 16px;
    padding: 32px;
    margin-bottom: 24px;
    color: white;
    position: relative;
    overflow: hidden;
  }

  .welcome-container::before {
    content: '';
    position: absolute;
    top: 0;
    right: 0;
    width: 200px;
    height: 200px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    transform: translate(50%, -50%);
  }

  .welcome-header {
    position: relative;
    z-index: 1;
  }

  .user-info {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 16px;
  }

  .user-avatar {
    border: 3px solid rgba(255, 255, 255, 0.3);
  }

  .user-details {
    flex: 1;
  }

  .user-name {
    color: white !important;
    margin-bottom: 4px !important;
    font-size: 24px;
    font-weight: 600;
  }

  .user-role {
    background: rgba(255, 255, 255, 0.2);
    border: 1px solid rgba(255, 255, 255, 0.3);
    color: white;
  }

  .system-status {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 16px;
  }

  .status-indicator {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #52c41a;
    animation: pulse 2s infinite;
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 rgba(82, 196, 26, 0.7);
    }
    70% {
      box-shadow: 0 0 0 10px rgba(82, 196, 26, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(82, 196, 26, 0);
    }
  }

  .greeting-text {
    color: rgba(255, 255, 255, 0.9) !important;
    font-size: 16px;
  }

  .last-login {
    color: rgba(255, 255, 255, 0.8) !important;
    font-size: 14px;
  }

  .content-section {
    margin-bottom: 32px;

    &:last-child {
      margin-bottom: 0;
    }
  }

  .section-title {
    margin-bottom: 16px !important;
    color: #262626;
    font-weight: 600;
  }

  @media (max-width: 768px) {
    .welcome-container {
      padding: 24px 16px;
    }

    .user-info {
      flex-direction: column;
      text-align: center;
    }

    .user-name {
      font-size: 20px;
    }
  }
`;

const Welcome: React.FC = () => {
  const { initialState } = useModel('@@initialState');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statisticsData, setStatisticsData] = useState<API.StatisticsData | null>(null);
  const [recentActivities, setRecentActivities] = useState<OperationLog[]>([]);

  // 获取问候语
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return '早上好';
    if (hour < 18) return '下午好';
    return '晚上好';
  };

  // 格式化最后登录时间
  const formatLastLogin = (dateString: string) => {
    if (!dateString) return '首次登录';
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 60) return `${minutes}分钟前`;
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;
    return date.toLocaleDateString();
  };

  // 获取角色显示名称
  const getRoleDisplayName = (roles: any[]) => {
    if (!roles || roles.length === 0) return '普通用户';
    const role = roles[0]?.name || 'user';
    // 后面在后台接口中加入字典服务，这里使用字典替代
    const roleMap = {
      admin: '系统管理员',
      manager: '管理员',
      user: '普通用户',
    };
    return roleMap[role as keyof typeof roleMap] || role;
  };

  // 获取用户主要角色
  const getUserRole = (roles: any[]) => {
    if (!roles || roles.length === 0) return 'user';
    return roles[0]?.name || 'user';
  };

  // 加载页面数据
  const loadPageData = async () => {
    try {
      setLoading(true);
      setError(null);

      // 获取当前用户角色
      const userRole = getUserRole(currentUser?.roles || []);

      // 根据用户角色决定是否加载数据
      const promises = [];

      // 只有管理员和系统管理员才能访问统计数据
      if (userRole === 'admin' || userRole === 'manager') {
        promises.push(getUsersStatistics());
      } else {
        promises.push(Promise.reject(new Error('No permission')));
      }

      // 只有管理员和系统管理员才能访问活动数据
      if (userRole === 'admin' || userRole === 'manager') {
        promises.push(getRecentActiveUsers({ days: 7, limit: 10 }));
      } else {
        promises.push(Promise.reject(new Error('No permission')));
      }

      // 并行加载所有数据
      const [statistics, activities] = await Promise.allSettled(promises);

      if (statistics.status === 'fulfilled') {
        const statsResponse = statistics.value as API.UsersStatisticsResponse;
        if (statsResponse?.data) {
          setStatisticsData(statsResponse.data);
        }
      } else {
        console.log('用户无权限访问统计数据或获取失败:', statistics.reason);
      }

      if (activities.status === 'fulfilled') {
        const activitiesResponse = activities.value as API.RecentActiveUsersResponse;
        if (activitiesResponse?.data) {
          // 转换活跃用户数据为活动数据格式
          const activityData = activitiesResponse.data.map((user: any, index: number) => ({
            id: index + 1,
            action: 'LOGIN',
            resource: 'USER',
            resourceId: user.id || index + 1,
            status: 'SUCCESS' as const,
            ipAddress: '127.0.0.1',
            userAgent: 'Web Browser',
            createdAt: user.lastLoginAt,
            user: {
              id: user.id || index + 1,
              username: user.username,
              email: user.email,
            },
          }));
          setRecentActivities(activityData);
        }
      } else {
        console.log('用户无权限访问活动数据或获取失败:', activities.reason);
      }

    } catch (error) {
      console.error('加载页面数据失败:', error);
      setError('网络连接失败，请检查网络后重试');
      message.error('加载页面数据失败，请刷新重试');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPageData();
  }, []);

  // 获取当前用户信息
  const currentUser = initialState?.currentUser;

  // 如果有网络错误，显示错误页面
  if (error) {
    return <NetworkErrorDisplay onRetry={loadPageData} />;
  }

  // 如果正在加载，显示骨架屏
  if (loading) {
    return <WelcomePageSkeleton />;
  }

  return (
    <div className={welcomeStyles}>
      <PageContainer
        header={{
          title: null,
          breadcrumb: {},
        }}
      >
        {/* 欢迎头部区域 */}
        <div className="welcome-container">
          <div className="welcome-header">
            <div className="user-info">
               <Avatar
                 size={64}
                 src={currentUser?.profile?.avatar}
                 icon={<UserOutlined />}
                 className="user-avatar"
               />
               <div className="user-details">
                 <Title level={2} className="user-name">
                   {getGreeting()}，{currentUser?.profile?.firstName || currentUser?.username || '用户'}！
                 </Title>
                 <Space size="middle">
                   <Tag className="user-role">
                     {getRoleDisplayName(currentUser?.roles || [])}
                   </Tag>
                   {currentUser?.lastLoginAt && (
                     <Text className="last-login">
                       <ClockCircleOutlined style={{ marginRight: 4 }} />
                       上次登录：{formatLastLogin(currentUser.lastLoginAt)}
                     </Text>
                   )}
                 </Space>
               </div>
             </div>

            <Text className="greeting-text">
              欢迎使用 NestCore 用户管理系统 v1.0.0，让我们开始今天的工作吧！
            </Text>
          </div>
        </div>

        {/* 统计卡片区域 */}
        {(getUserRole(currentUser?.roles || []) === 'admin' || getUserRole(currentUser?.roles || []) === 'manager') && (
          <div className="content-section">
            <ErrorBoundary>
              {statisticsData ? (
                <StatisticsCards data={statisticsData} />
              ) : (
                <StatisticsSkeleton />
              )}
            </ErrorBoundary>
          </div>
        )}

        {/* 快速操作和最近活动 */}
         <div className="content-section">
           <Row gutter={[24, 24]}>
             <Col xs={24} lg={getUserRole(currentUser?.roles || []) === 'admin' || getUserRole(currentUser?.roles || []) === 'manager' ? 12 : 24}>
               <ErrorBoundary>
                 {loading ? (
                   <QuickActionsSkeleton />
                 ) : (
                   <QuickActions userRole={getUserRole(currentUser?.roles || [])} />
                 )}
               </ErrorBoundary>
             </Col>
             {(getUserRole(currentUser?.roles || []) === 'admin' || getUserRole(currentUser?.roles || []) === 'manager') && (
               <Col xs={24} lg={12}>
                 <ErrorBoundary>
                   {recentActivities.length > 0 ? (
                     <RecentActivity
                       data={recentActivities}
                       loading={loading}
                     />
                   ) : (
                     <RecentActivitySkeleton />
                   )}
                 </ErrorBoundary>
               </Col>
             )}
           </Row>
         </div>

      </PageContainer>
    </div>
  );
};

export default Welcome;
