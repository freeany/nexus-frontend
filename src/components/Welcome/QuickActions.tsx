import React from 'react';
import { Card, Button, Space, Divider, Typography, message } from 'antd';
import {
  PlusOutlined,
  SafetyOutlined,
  BarChartOutlined,
  DeleteOutlined,
  TeamOutlined,
  EyeOutlined,
  FileTextOutlined,
  RiseOutlined,
  SearchOutlined,
  UserOutlined,
  EditOutlined,
  HistoryOutlined,
  PieChartOutlined,
} from '@ant-design/icons';
import { css } from '@emotion/css';
import { history } from '@umijs/max';

const { Title, Text } = Typography;

// 用户角色类型
export type UserRole = 'admin' | 'manager' | 'user';

interface QuickActionsProps {
  userRole: UserRole;
  onAction?: (actionType: string, params?: any) => void;
}

// 样式定义
const quickActionsStyles = css`
  .quick-actions-card {
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
    border: 1px solid #f0f0f0;
  }
  
  .actions-header {
    margin-bottom: 20px;
    
    .ant-typography-title {
      margin-bottom: 4px !important;
    }
  }
  
  .actions-section {
    margin-bottom: 24px;
    
    &:last-child {
      margin-bottom: 0;
    }
  }
  
  .section-title {
    color: #8c8c8c;
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 12px;
  }
  
  .action-button {
    height: 40px;
    border-radius: 8px;
    font-weight: 500;
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
  }
  
  .primary-action {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    color: white;
    
    &:hover {
      background: linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%) !important;
      color: white !important;
    }
  }
  
  .secondary-action {
    background: #f8f9fa;
    border: 1px solid #e9ecef;
    color: #495057;
    
    &:hover {
      background: #e9ecef !important;
      border-color: #dee2e6 !important;
      color: #495057 !important;
    }
  }
  
  .danger-action {
    background: #fff2f0;
    border: 1px solid #ffccc7;
    color: #ff4d4f;
    
    &:hover {
      background: #ffccc7 !important;
      border-color: #ffa39e !important;
      color: #ff4d4f !important;
    }
  }
  
  .actions-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 12px;
  }
  
  .role-badge {
    display: inline-block;
    padding: 2px 8px;
    border-radius: 12px;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    
    &.admin {
      background: #fff0f6;
      color: #c41d7f;
    }
    
    &.manager {
      background: #f6ffed;
      color: #389e0d;
    }
    
    &.user {
      background: #e6f7ff;
      color: #1890ff;
    }
  }
`;

const QuickActions: React.FC<QuickActionsProps> = ({ userRole, onAction }) => {
  // 处理操作点击
  const handleAction = (actionType: string, params?: any) => {
    if (onAction) {
      onAction(actionType, params);
    } else {
      // 默认处理逻辑
      handleDefaultAction(actionType, params);
    }
  };

  // 默认操作处理
  const handleDefaultAction = (actionType: string, params?: any) => {
    switch (actionType) {
      case 'create-user':
        history.push('/admin/users/create');
        break;
      case 'manage-roles':
        history.push('/admin/roles');
        break;
      case 'view-reports':
        history.push('/admin/reports');
        break;
      case 'cleanup-logs':
        message.info('日志清理功能开发中...');
        break;
      case 'batch-operations':
        history.push('/admin/users?tab=batch');
        break;
      case 'view-users':
        history.push('/admin/users');
        break;
      case 'view-logs':
        history.push('/admin/logs');
        break;
      case 'activity-report':
        history.push('/admin/reports/activity');
        break;
      case 'search-profiles':
        history.push('/admin/profiles/search');
        break;
      case 'view-profile':
        history.push('/account/center');
        break;
      case 'edit-profile':
        history.push('/account/settings');
        break;
      case 'my-logs':
        history.push('/account/logs');
        break;
      case 'my-stats':
        history.push('/account/stats');
        break;
      default:
        message.info(`执行操作: ${actionType}`);
    }
  };

  // 获取角色显示名称
  const getRoleDisplayName = (role: UserRole) => {
    const roleNames = {
      admin: '系统管理员',
      manager: '管理员',
      user: '普通用户',
    };
    return roleNames[role];
  };

  // 管理员操作
  const renderAdminActions = () => (
    <>
      <div className="actions-section">
        <div className="section-title">用户管理</div>
        <div className="actions-grid">
          <Button
            type="primary"
            icon={<PlusOutlined />}
            className="action-button primary-action"
            onClick={() => handleAction('create-user')}
          >
            创建用户
          </Button>
          <Button
            icon={<TeamOutlined />}
            className="action-button secondary-action"
            onClick={() => handleAction('batch-operations')}
          >
            批量操作
          </Button>
        </div>
      </div>

      <div className="actions-section">
        <div className="section-title">系统管理</div>
        <div className="actions-grid">
          <Button
            icon={<SafetyOutlined />}
            className="action-button secondary-action"
            onClick={() => handleAction('manage-roles')}
          >
            角色管理
          </Button>
          <Button
            icon={<BarChartOutlined />}
            className="action-button secondary-action"
            onClick={() => handleAction('view-reports')}
          >
            系统报告
          </Button>
        </div>
      </div>

      <div className="actions-section">
        <div className="section-title">维护操作</div>
        <div className="actions-grid">
          <Button
            icon={<DeleteOutlined />}
            className="action-button danger-action"
            onClick={() => handleAction('cleanup-logs')}
          >
            清理日志
          </Button>
        </div>
      </div>
    </>
  );

  // 管理员操作
  const renderManagerActions = () => (
    <>
      <div className="actions-section">
        <div className="section-title">用户管理</div>
        <div className="actions-grid">
          <Button
            type="primary"
            icon={<EyeOutlined />}
            className="action-button primary-action"
            onClick={() => handleAction('view-users')}
          >
            查看用户
          </Button>
          <Button
            icon={<SearchOutlined />}
            className="action-button secondary-action"
            onClick={() => handleAction('search-profiles')}
          >
            搜索资料
          </Button>
        </div>
      </div>

      <div className="actions-section">
        <div className="section-title">数据分析</div>
        <div className="actions-grid">
          <Button
            icon={<FileTextOutlined />}
            className="action-button secondary-action"
            onClick={() => handleAction('view-logs')}
          >
            操作日志
          </Button>
          <Button
            icon={<RiseOutlined />}
            className="action-button secondary-action"
            onClick={() => handleAction('activity-report')}
          >
            活动报告
          </Button>
        </div>
      </div>
    </>
  );

  // 普通用户操作
  const renderUserActions = () => (
    <>
      <div className="actions-section">
        <div className="section-title">个人中心</div>
        <div className="actions-grid">
          <Button
            type="primary"
            icon={<UserOutlined />}
            className="action-button primary-action"
            onClick={() => handleAction('view-profile')}
          >
            查看资料
          </Button>
          <Button
            icon={<EditOutlined />}
            className="action-button secondary-action"
            onClick={() => handleAction('edit-profile')}
          >
            编辑信息
          </Button>
        </div>
      </div>

      <div className="actions-section">
        <div className="section-title">个人数据</div>
        <div className="actions-grid">
          <Button
            icon={<HistoryOutlined />}
            className="action-button secondary-action"
            onClick={() => handleAction('my-logs')}
          >
            操作记录
          </Button>
          <Button
            icon={<PieChartOutlined />}
            className="action-button secondary-action"
            onClick={() => handleAction('my-stats')}
          >
            操作统计
          </Button>
        </div>
      </div>
    </>
  );

  return (
    <div className={quickActionsStyles}>
      <Card className="quick-actions-card" bordered={false}>
        <div className="actions-header">
          <Title level={4}>快速操作</Title>
          <Text type="secondary">
            当前角色: <span className={`role-badge ${userRole}`}>{getRoleDisplayName(userRole)}</span>
          </Text>
        </div>

        {userRole === 'admin' && renderAdminActions()}
        {userRole === 'manager' && renderManagerActions()}
        {userRole === 'user' && renderUserActions()}
      </Card>
    </div>
  );
};

export default QuickActions;