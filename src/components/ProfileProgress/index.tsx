import React from 'react';
import { Card, Progress, Typography, Space } from 'antd';
import { CheckCircleOutlined, ExclamationCircleOutlined } from '@ant-design/icons';
import { createStyles } from 'antd-style';

const { Title, Text } = Typography;

const useStyles = createStyles(({ token }) => ({
  card: {
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '16px',
  },
  cardTitle: {
    fontSize: '16px',
    fontWeight: 600,
    color: token.colorText,
    marginBottom: '16px',
  },
  progressWrapper: {
    marginBottom: '16px',
  },
  tipsList: {
    marginTop: '12px',
  },
  tipItem: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '8px',
    fontSize: '13px',
    '&:last-child': {
      marginBottom: 0,
    },
  },
  completedTip: {
    color: token.colorSuccess,
  },
  incompleteTip: {
    color: token.colorWarning,
  },
  iconWrapper: {
    marginRight: '8px',
  },
}));

export interface ProfileProgressProps {
  /** 完整度百分比 */
  percentage: number;
  /** 已完成的字段列表 */
  completedFields?: string[];
  /** 未完成的字段列表 */
  incompleteFields?: string[];
  /** 是否显示提示信息 */
  showTips?: boolean;
  /** 自定义样式类名 */
  className?: string;
}

const ProfileProgress: React.FC<ProfileProgressProps> = ({
  percentage,
  completedFields = [],
  incompleteFields = [],
  showTips = true,
  className,
}) => {
  const { styles, cx } = useStyles();

  // 根据完整度确定进度条颜色
  const getProgressColor = (percent: number) => {
    if (percent >= 80) return '#52c41a'; // 绿色
    if (percent >= 60) return '#faad14'; // 橙色
    return '#f5222d'; // 红色
  };

  // 根据完整度确定状态文本
  const getStatusText = (percent: number) => {
    if (percent >= 90) return '资料完善';
    if (percent >= 70) return '资料较完整';
    if (percent >= 50) return '资料一般';
    return '资料待完善';
  };

  return (
    <Card
      className={cx(styles.card, className)}
      title={
        <Title level={4} className={styles.cardTitle}>
          资料完整度
        </Title>
      }
      bordered={false}
    >
      <div className={styles.progressWrapper}>
        <Progress
          percent={percentage}
          strokeColor={getProgressColor(percentage)}
          format={(percent) => (
            <Space direction="vertical" size={0} align="center">
              <Text strong style={{ fontSize: '16px' }}>
                {percent}%
              </Text>
              <Text style={{ fontSize: '12px', color: '#8c8c8c' }}>
                {getStatusText(percent || 0)}
              </Text>
            </Space>
          )}
        />
      </div>

      {showTips && (completedFields.length > 0 || incompleteFields.length > 0) && (
        <div className={styles.tipsList}>
          {completedFields.length > 0 && (
            <div className={cx(styles.tipItem, styles.completedTip)}>
              <CheckCircleOutlined className={styles.iconWrapper} />
              <Text className={styles.completedTip}>
                已完善：{completedFields.join('、')}
              </Text>
            </div>
          )}
          {incompleteFields.length > 0 && (
            <div className={cx(styles.tipItem, styles.incompleteTip)}>
              <ExclamationCircleOutlined className={styles.iconWrapper} />
              <Text className={styles.incompleteTip}>
                待完善：{incompleteFields.join('、')}
              </Text>
            </div>
          )}
        </div>
      )}
    </Card>
  );
};

export default ProfileProgress;