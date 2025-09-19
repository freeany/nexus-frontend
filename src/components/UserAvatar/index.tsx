import React from 'react';
import { Avatar, Badge } from 'antd';
import { UserOutlined } from '@ant-design/icons';
import { createStyles } from 'antd-style';

const useStyles = createStyles(({ token }) => ({
  avatar: {
    border: '2px solid #fff',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
  },
  avatarLarge: {
    border: '4px solid #fff',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
  },
  statusDot: {
    '& .ant-badge-dot': {
      width: '12px',
      height: '12px',
      border: '2px solid #fff',
    },
  },
  statusDotLarge: {
    '& .ant-badge-dot': {
      width: '16px',
      height: '16px',
      border: '3px solid #fff',
    },
  },
}));

export interface UserAvatarProps {
  /** 头像地址 */
  src?: string;
  /** 头像尺寸 */
  size?: number | 'small' | 'default' | 'large';
  /** 用户名，用于生成默认头像 */
  username?: string;
  /** 是否显示在线状态 */
  showStatus?: boolean;
  /** 在线状态 */
  isOnline?: boolean;
  /** 自定义样式类名 */
  className?: string;
  /** 点击事件 */
  onClick?: () => void;
}

const UserAvatar: React.FC<UserAvatarProps> = ({
  src,
  size = 'default',
  username,
  showStatus = false,
  isOnline = false,
  className,
  onClick,
}) => {
  const { styles, cx } = useStyles();

  // 根据尺寸确定样式
  const isLarge = size === 'large' || (typeof size === 'number' && size >= 80);
  const avatarClass = cx(
    isLarge ? styles.avatarLarge : styles.avatar,
    className
  );
  const statusClass = isLarge ? styles.statusDotLarge : styles.statusDot;

  // 生成用户名首字母作为默认头像
  const getAvatarText = (name?: string) => {
    if (!name) return undefined;
    return name.charAt(0).toUpperCase();
  };

  const avatarElement = (
    <Avatar
      src={src}
      size={size}
      icon={!src && !username ? <UserOutlined /> : undefined}
      className={avatarClass}
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {!src && username ? getAvatarText(username) : undefined}
    </Avatar>
  );

  // 如果需要显示状态，用Badge包装
  if (showStatus) {
    return (
      <Badge
        dot
        status={isOnline ? 'success' : 'default'}
        className={statusClass}
        offset={isLarge ? [-8, 8] : [-6, 6]}
      >
        {avatarElement}
      </Badge>
    );
  }

  return avatarElement;
};

export default UserAvatar;