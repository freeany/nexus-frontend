import React from 'react';
import { Card, List, Avatar, Tag, Typography, Button, Empty, Spin } from 'antd';
import {
  UserOutlined,
  EditOutlined,
  SafetyOutlined,
  DeleteOutlined,
  LoginOutlined,
  LogoutOutlined,
  FileTextOutlined,
  EyeOutlined,
  PlusOutlined,
  MoreOutlined,
} from '@ant-design/icons';
import { css } from '@emotion/css';
import { history } from '@umijs/max';

const { Text, Title } = Typography;

// 操作日志数据类型
export interface OperationLog {
  id: number;
  action: string;
  resource: string;
  resourceId: number;
  status: 'SUCCESS' | 'FAILED';
  ipAddress: string;
  userAgent: string;
  createdAt: string;
  user: {
    id: number;
    username: string;
    email: string;
  };
}

interface RecentActivityProps {
  data?: OperationLog[];
  loading?: boolean;
  onViewMore?: () => void;
}

// 样式定义
const activityStyles = css`
  .activity-card {
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    border: 1px solid #f0f0f0;
    height: 100%;
  }
  
  .activity-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
    
    .ant-typography-title {
      margin-bottom: 0 !important;
    }
  }
  
  .activity-list {
    .ant-list-item {
      padding: 16px 0;
      border-bottom: 1px solid #f5f5f5;
      
      &:last-child {
        border-bottom: none;
      }
    }
    
    .ant-list-item-meta {
      align-items: flex-start;
    }
    
    .ant-list-item-meta-avatar {
      margin-right: 12px;
    }
    
    .ant-list-item-meta-content {
      flex: 1;
    }
  }
  
  .activity-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  
  .activity-main {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }
  
  .activity-user {
    font-weight: 600;
    color: #262626;
  }
  
  .activity-action {
    color: #595959;
  }
  
  .activity-resource {
    color: #1890ff;
    font-weight: 500;
  }
  
  .activity-meta {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 4px;
  }
  
  .activity-time {
    color: #8c8c8c;
    font-size: 12px;
  }
  
  .activity-ip {
    color: #8c8c8c;
    font-size: 12px;
  }
  
  .status-tag {
    &.success {
      background: #f6ffed;
      border-color: #b7eb8f;
      color: #389e0d;
    }
    
    &.failed {
      background: #fff2f0;
      border-color: #ffccc7;
      color: #cf1322;
    }
  }
  
  .action-icon {
    width: 32px;
    height: 32px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    
    &.login {
      background: #e6f7ff;
      color: #1890ff;
    }
    
    &.logout {
      background: #fff7e6;
      color: #fa8c16;
    }
    
    &.create {
      background: #f6ffed;
      color: #52c41a;
    }
    
    &.update {
      background: #f0f5ff;
      color: #2f54eb;
    }
    
    &.delete {
      background: #fff2f0;
      color: #ff4d4f;
    }
    
    &.view {
      background: #f9f0ff;
      color: #722ed1;
    }
    
    &.default {
      background: #fafafa;
      color: #8c8c8c;
    }
  }
  
  .view-more-btn {
    width: 100%;
    margin-top: 16px;
    border-radius: 8px;
    height: 40px;
    border: 1px dashed #d9d9d9;
    background: #fafafa;
    color: #595959;
    
    &:hover {
      border-color: #1890ff !important;
      color: #1890ff !important;
      background: #f0f5ff !important;
    }
  }
`;

const RecentActivity: React.FC<RecentActivityProps> = ({ data = [], loading = false, onViewMore }) => {
  // 获取操作图标
  const getActionIcon = (action: string) => {
    const actionLower = action.toLowerCase();
    
    if (actionLower.includes('login')) {
      return { icon: <LoginOutlined />, className: 'login' };
    } else if (actionLower.includes('logout')) {
      return { icon: <LogoutOutlined />, className: 'logout' };
    } else if (actionLower.includes('create') || actionLower.includes('add')) {
      return { icon: <PlusOutlined />, className: 'create' };
    } else if (actionLower.includes('update') || actionLower.includes('edit')) {
      return { icon: <EditOutlined />, className: 'update' };
    } else if (actionLower.includes('delete') || actionLower.includes('remove')) {
      return { icon: <DeleteOutlined />, className: 'delete' };
    } else if (actionLower.includes('view') || actionLower.includes('get')) {
      return { icon: <EyeOutlined />, className: 'view' };
    } else if (actionLower.includes('role') || actionLower.includes('permission')) {
      return { icon: <SafetyOutlined />, className: 'update' };
    } else {
      return { icon: <FileTextOutlined />, className: 'default' };
    }
  };

  // 格式化操作描述
  const formatActionDescription = (log: OperationLog) => {
    const actionMap: Record<string, string> = {
      'USER_LOGIN': '登录系统',
      'USER_LOGOUT': '退出系统',
      'USER_CREATE': '创建用户',
      'USER_UPDATE': '更新用户信息',
      'USER_DELETE': '删除用户',
      'ROLE_CREATE': '创建角色',
      'ROLE_UPDATE': '更新角色',
      'ROLE_DELETE': '删除角色',
      'PROFILE_UPDATE': '更新个人资料',
      'PASSWORD_CHANGE': '修改密码',
    };
    
    return actionMap[log.action] || log.action;
  };

  // 格式化时间
  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (minutes < 1) {
      return '刚刚';
    } else if (minutes < 60) {
      return `${minutes}分钟前`;
    } else if (hours < 24) {
      return `${hours}小时前`;
    } else if (days < 7) {
      return `${days}天前`;
    } else {
      return date.toLocaleDateString();
    }
  };

  // 处理查看更多
  const handleViewMore = () => {
    if (onViewMore) {
      onViewMore();
    } else {
      history.push('/admin/logs');
    }
  };

  return (
    <div className={activityStyles}>
      <Card className="activity-card" bordered={false}>
        <div className="activity-header">
          <Title level={4}>最近活动</Title>
          <Text type="secondary">系统操作动态</Text>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <Spin size="large" />
          </div>
        ) : data.length === 0 ? (
          <Empty
            description="暂无活动记录"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            style={{ margin: '40px 0' }}
          />
        ) : (
          <>
            <List
              className="activity-list"
              dataSource={data}
              renderItem={(item) => {
                const actionIcon = getActionIcon(item.action);
                return (
                  <List.Item>
                    <List.Item.Meta
                      avatar={
                        <div className={`action-icon ${actionIcon.className}`}>
                          {actionIcon.icon}
                        </div>
                      }
                      description={
                        <div className="activity-item">
                          <div className="activity-main">
                            <span className="activity-user">{item.user.username}</span>
                            <span className="activity-action">{formatActionDescription(item)}</span>
                            {item.resource && (
                              <span className="activity-resource">
                                {item.resource}#{item.resourceId}
                              </span>
                            )}
                            <Tag
                              className={`status-tag ${item.status.toLowerCase()}`}
                            >
                              {item.status === 'SUCCESS' ? '成功' : '失败'}
                            </Tag>
                          </div>
                          <div className="activity-meta">
                            <span className="activity-time">{formatTime(item.createdAt)}</span>
                            <span className="activity-ip">IP: {item.ipAddress}</span>
                          </div>
                        </div>
                      }
                    />
                  </List.Item>
                );
              }}
            />
            
            <Button
              type="dashed"
              icon={<MoreOutlined />}
              className="view-more-btn"
              onClick={handleViewMore}
            >
              查看更多活动记录
            </Button>
          </>
        )}
      </Card>
    </div>
  );
};

export default RecentActivity;