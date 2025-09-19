import React, { useState, useEffect } from 'react';
import { Row, Col, Spin, Alert, Space, Button } from 'antd';
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  CalendarOutlined,
  EnvironmentOutlined,
  TeamOutlined,
  BankOutlined,
  IdcardOutlined,
  ReloadOutlined
} from '@ant-design/icons';
import { createStyles } from 'antd-style';
import { currentUser } from '@/services/ant-design-pro/api';
import UserAvatar from '@/components/UserAvatar';
import InfoCard from '@/components/InfoCard';
import ProfileProgress from '@/components/ProfileProgress';
import LoadingSkeleton from '@/components/LoadingSkeleton';
import ErrorBoundary from '@/components/ErrorBoundary';

const useStyles = createStyles(({ token, css }) => {
  return {
    container: css`
      padding: 24px;
      background: ${token.colorBgLayout};
      min-height: calc(100vh - 64px);

      @media (max-width: 768px) {
        padding: 16px;
      }
    `,

    card: css`
       background: ${token.colorBgContainer};
       border-radius: ${token.borderRadiusLG}px;
       box-shadow: ${token.boxShadowTertiary};
       border: 1px solid ${token.colorBorderSecondary};
       margin-bottom: 24px;
       overflow: hidden;

       @media (max-width: 768px) {
         margin-bottom: 16px;
         border-radius: ${token.borderRadius}px;
       }
     `,

    profileHeader: css`
      background: linear-gradient(135deg, ${token.colorPrimary} 0%, ${token.colorPrimaryHover} 100%);
      padding: 40px 24px;
      text-align: center;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: -50%;
        left: -50%;
        width: 200%;
        height: 200%;
        background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
        animation: shimmer 3s ease-in-out infinite;
      }

      @keyframes shimmer {
        0%, 100% { transform: rotate(0deg); }
        50% { transform: rotate(180deg); }
      }

      @media (max-width: 768px) {
        padding: 32px 16px;
      }
    `,

    userName: css`
      font-size: 24px;
      font-weight: 600;
      color: ${token.colorWhite};
      margin: 16px 0 8px;
      text-shadow: 0 2px 4px rgba(0,0,0,0.1);
      position: relative;
      z-index: 1;

      @media (max-width: 768px) {
        font-size: 20px;
        margin: 12px 0 6px;
      }
    `,

    userEmail: css`
      font-size: 14px;
      color: rgba(255, 255, 255, 0.85);
      position: relative;
      z-index: 1;

      @media (max-width: 768px) {
        font-size: 13px;
      }
    `,

    errorContainer: css`
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 400px;
      padding: 24px;

      .ant-alert {
        max-width: 500px;
        width: 100%;
        border-radius: ${token.borderRadiusLG}px;
        box-shadow: ${token.boxShadowTertiary};
      }
    `,

    retryButton: css`
      border-radius: ${token.borderRadius}px;
      box-shadow: ${token.boxShadowTertiary};

      &:hover {
        transform: translateY(-1px);
        box-shadow: ${token.boxShadowSecondary};
      }
    `,

    fadeIn: css`
      animation: fadeIn 0.6s ease-out;

      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `,

    slideInLeft: css`
      animation: slideInLeft 0.6s ease-out;

      @keyframes slideInLeft {
        from {
          opacity: 0;
          transform: translateX(-30px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
    `,

    slideInRight: css`
      animation: slideInRight 0.6s ease-out 0.2s both;

      @keyframes slideInRight {
        from {
          opacity: 0;
          transform: translateX(30px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
    `,

    pulseOnHover: css`
      transition: all 0.3s ease;

      &:hover {
        animation: pulse 1s ease-in-out;
      }

      @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.02); }
        100% { transform: scale(1); }
      }
    `,
  };
});

const AccountCenter: React.FC = () => {
  const { styles } = useStyles();
  const [userInfo, setUserInfo] = useState<API.CurrentUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUserInfo = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await currentUser();
      setUserInfo(response.data);
    } catch (err) {
      setError('获取用户信息失败，请稍后重试');
      console.error('Failed to fetch user info:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserInfo();
  }, []);

  const handleRetry = () => {
    fetchUserInfo();
  };

// 计算个人资料完整度
const calculateProfileCompleteness = (profile: API.CurrentUser['profile']) => {
  if (!profile) return { percentage: 0, completed: [], incomplete: [] };

  const fieldMap = {
    firstName: '英文名',
    lastName: '英文姓',
    phone: '手机号码',
    birthday: '生日',
    gender: '性别',
    address: '地址',
    bio: '个人简介',
    company: '公司',
    position: '职位'
  };

  const completed: string[] = [];
  const incomplete: string[] = [];

  Object.entries(fieldMap).forEach(([field, label]) => {
    const value = profile[field as keyof typeof profile];
    if (value !== null && value !== undefined && value !== '') {
      completed.push(label);
    } else {
      incomplete.push(label);
    }
  });

  const percentage = Math.round((completed.length / Object.keys(fieldMap).length) * 100);

  return { percentage, completed, incomplete };
};



  if (loading) {
    return <LoadingSkeleton />;
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.errorContainer}>
          <Alert
            message="加载失败"
            description={error}
            type="error"
            showIcon
            action={
              <Button
                type="primary"
                icon={<ReloadOutlined />}
                onClick={handleRetry}
                className={styles.retryButton}
              >
                重新加载
              </Button>
            }
          />
        </div>
      </div>
    );
  }

  if (!userInfo) {
    return (
      <div className={styles.container}>
        <div className={styles.errorContainer}>
          <Alert
            message="用户信息不存在"
            description="无法获取用户信息，请重新登录"
            type="warning"
            showIcon
            action={
              <Button
                type="primary"
                onClick={() => window.location.href = '/user/login'}
              >
                重新登录
              </Button>
            }
          />
        </div>
      </div>
    );
  }

  const { percentage, completed, incomplete } = calculateProfileCompleteness(userInfo.profile);
  const displayName = userInfo.profile?.firstName && userInfo.profile?.lastName
    ? `${userInfo.profile.firstName} ${userInfo.profile.lastName}`
    : userInfo.username;
  return (
    <ErrorBoundary>
      <div className={`${styles.container} ${styles.fadeIn}`}>
        <Row gutter={[24, 24]}>
          {/* 左侧用户基本信息 */}
          <Col xs={24} lg={8} className={styles.slideInLeft}>
            {/* 用户头像和基本信息 */}
            <div className={styles.card} style={{ padding: 0, overflow: 'hidden' }}>
              <div className={styles.profileHeader}>
                <UserAvatar
                  src={userInfo.profile?.avatar}
                  size={120}
                  username={displayName}
                  showStatus={true}
                  isOnline={userInfo.isActive}
                />
                <div className={styles.userName}>{displayName}</div>
                <div className={styles.userEmail}>{userInfo.email}</div>
              </div>

              <div style={{ padding: '24px' }}>
                <InfoCard
                  title=""
                  items={[
                    {
                      label: '用户名',
                      value: userInfo.username,
                      icon: <UserOutlined />,
                    },
                    {
                      label: '邮箱',
                      value: userInfo.email,
                      icon: <MailOutlined />,
                    },
                    {
                      label: '状态',
                      value: userInfo.isActive ? '已激活' : '未激活',
                      icon: <TeamOutlined />,
                      isStatus: true,
                      statusColor: userInfo.isActive ? 'success' : 'error',
                    },
                    {
                      label: '角色',
                      value: userInfo.roles?.map(role => role.description).join(', ') || '普通用户',
                      icon: <IdcardOutlined />,
                    },
                  ]}
                />
              </div>
            </div>

            {/* 资料完整度 */}
            <ProfileProgress
              percentage={percentage}
              completedFields={completed}
              incompleteFields={incomplete}
            />
          </Col>

          {/* 右侧详细信息 */}
          <Col xs={24} lg={16} className={styles.slideInRight}>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              {/* 个人信息 */}
              <InfoCard
                title="个人信息"
                items={[
                  {
                    label: '英文姓名',
                    value: userInfo.profile?.firstName && userInfo.profile?.lastName
                      ? `${userInfo.profile.firstName} ${userInfo.profile.lastName}`
                      : undefined,
                  },
                  {
                    label: '手机号码',
                    value: userInfo.profile?.phone,
                    icon: <PhoneOutlined />,
                  },
                  {
                    label: '生日',
                    value: userInfo.profile?.birthday,
                    icon: <CalendarOutlined />,
                  },
                  {
                    label: '性别',
                    value: userInfo.profile?.gender === 'male' ? '男' :
                           userInfo.profile?.gender === 'female' ? '女' : undefined,
                  },
                  {
                    label: '地址',
                    value: userInfo.profile?.address,
                    icon: <EnvironmentOutlined />,
                  },
                  {
                    label: '个人简介',
                    value: userInfo.profile?.bio,
                  },
                ]}
              />

              {/* 工作信息 */}
              <InfoCard
                title="工作信息"
                items={[
                  {
                    label: '公司',
                    value: userInfo.profile?.company,
                    icon: <BankOutlined />,
                  },
                  {
                    label: '职位',
                    value: userInfo.profile?.position,
                  },
                ]}
              />

              {/* 账户信息 */}
              <InfoCard
                title="账户信息"
                items={[
                  {
                    label: '注册时间',
                    value: userInfo.createdAt ? new Date(userInfo.createdAt).toLocaleDateString() : '未知',
                  },
                  {
                    label: '最后登录',
                    value: userInfo.lastLoginAt ? new Date(userInfo.lastLoginAt).toLocaleDateString() : '未知',
                  },
                ]}
              />
            </Space>
          </Col>
        </Row>
      </div>
    </ErrorBoundary>
  );
};

export default AccountCenter;
