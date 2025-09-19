import React from 'react';
import { Card, Typography, Space, Tag, Divider } from 'antd';
import { createStyles } from 'antd-style';

const { Title, Text } = Typography;

const useStyles = createStyles(({ token }) => ({
  card: {
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '16px',
    '&:hover': {
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      transition: 'box-shadow 0.3s ease',
    },
  },
  cardTitle: {
    fontSize: '16px',
    fontWeight: 600,
    color: token.colorText,
    marginBottom: '16px',
  },
  infoItem: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '12px',
    '&:last-child': {
      marginBottom: 0,
    },
  },
  infoLabel: {
    minWidth: '80px',
    color: token.colorTextSecondary,
    fontSize: '14px',
  },
  infoValue: {
    flex: 1,
    color: token.colorText,
    fontSize: '14px',
    marginLeft: '16px',
  },
  emptyValue: {
    color: token.colorTextTertiary,
    fontStyle: 'italic',
  },
  statusTag: {
    borderRadius: '4px',
  },
  iconWrapper: {
    marginRight: '8px',
    color: token.colorPrimary,
  },
}));

export interface InfoItem {
  /** 标签名 */
  label: string;
  /** 值 */
  value?: string | number | React.ReactNode;
  /** 图标 */
  icon?: React.ReactNode;
  /** 是否为状态类型（显示为标签） */
  isStatus?: boolean;
  /** 状态颜色 */
  statusColor?: string;
  /** 是否为空值时显示的文本 */
  emptyText?: string;
}

export interface InfoCardProps {
  /** 卡片标题 */
  title: string;
  /** 信息项列表 */
  items: InfoItem[];
  /** 额外的操作按钮 */
  extra?: React.ReactNode;
  /** 自定义样式类名 */
  className?: string;
  /** 是否显示分割线 */
  showDivider?: boolean;
}

const InfoCard: React.FC<InfoCardProps> = ({
  title,
  items,
  extra,
  className,
  showDivider = false,
}) => {
  const { styles, cx } = useStyles();

  const renderValue = (item: InfoItem) => {
    const { value, isStatus, statusColor, emptyText = '未设置' } = item;

    if (value === undefined || value === null || value === '') {
      return <Text className={styles.emptyValue}>{emptyText}</Text>;
    }

    if (isStatus) {
      return (
        <Tag color={statusColor} className={styles.statusTag}>
          {value}
        </Tag>
      );
    }

    return <Text className={styles.infoValue}>{value}</Text>;
  };

  return (
    <Card
      className={cx(styles.card, className)}
      title={
        <Title level={4} className={styles.cardTitle}>
          {title}
        </Title>
      }
      extra={extra}
      bordered={false}
    >
      <Space direction="vertical" size={0} style={{ width: '100%' }}>
        {items.map((item, index) => (
          <React.Fragment key={index}>
            <div className={styles.infoItem}>
              <div className={styles.infoLabel}>
                {item.icon && (
                  <span className={styles.iconWrapper}>{item.icon}</span>
                )}
                {item.label}：
              </div>
              {renderValue(item)}
            </div>
            {showDivider && index < items.length - 1 && (
              <Divider style={{ margin: '8px 0' }} />
            )}
          </React.Fragment>
        ))}
      </Space>
    </Card>
  );
};

export default InfoCard;