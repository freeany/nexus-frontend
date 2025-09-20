import React, { Component, ReactNode } from 'react';
import { Result, Button, Card, Typography, Space } from 'antd';
import { 
  ExclamationCircleOutlined, 
  ReloadOutlined, 
  HomeOutlined,
  BugOutlined 
} from '@ant-design/icons';
import { css } from '@emotion/css';

const { Text, Paragraph } = Typography;

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

// 样式定义
const errorStyles = css`
  .error-container {
    min-height: 400px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #fafafa;
    border-radius: 12px;
    padding: 40px 20px;
  }
  
  .error-card {
    max-width: 600px;
    width: 100%;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
  
  .error-icon {
    font-size: 64px;
    color: #ff4d4f;
    margin-bottom: 24px;
  }
  
  .error-title {
    color: #262626;
    margin-bottom: 16px !important;
  }
  
  .error-description {
    color: #595959;
    margin-bottom: 24px;
  }
  
  .error-details {
    background: #f5f5f5;
    border-radius: 8px;
    padding: 16px;
    margin: 16px 0;
    border-left: 4px solid #ff4d4f;
  }
  
  .error-stack {
    background: #1f1f1f;
    color: #f0f0f0;
    border-radius: 6px;
    padding: 12px;
    font-family: 'Monaco', 'Menlo', 'Ubuntu Mono', monospace;
    font-size: 12px;
    line-height: 1.4;
    overflow-x: auto;
    max-height: 200px;
    overflow-y: auto;
  }
  
  .action-buttons {
    margin-top: 24px;
  }
  
  .retry-button {
    margin-right: 12px;
  }
  
  .error-info {
    margin-top: 16px;
    padding: 12px;
    background: #fff7e6;
    border: 1px solid #ffd591;
    border-radius: 6px;
  }
  
  @media (max-width: 768px) {
    .error-container {
      padding: 20px 16px;
      min-height: 300px;
    }
    
    .error-icon {
      font-size: 48px;
    }
    
    .action-buttons {
      .ant-btn {
        width: 100%;
        margin-bottom: 8px;
        margin-right: 0 !important;
      }
    }
  }
`;

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    this.setState({
      error,
      errorInfo,
    });

    // 调用外部错误处理函数
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }

    // 记录错误到控制台
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      // 如果提供了自定义fallback，使用它
      if (this.props.fallback) {
        return this.props.fallback;
      }

      const { error, errorInfo } = this.state;
      const isDevelopment = process.env.NODE_ENV === 'development';

      return (
        <div className={errorStyles}>
          <div className="error-container">
            <Card className="error-card" bordered={false}>
              <Result
                icon={<ExclamationCircleOutlined className="error-icon" />}
                title="页面出现了一些问题"
                subTitle="抱歉，页面加载时遇到了错误。请尝试刷新页面或联系技术支持。"
                extra={
                  <Space className="action-buttons" direction="vertical" size="middle">
                    <Space wrap>
                      <Button 
                        type="primary" 
                        icon={<ReloadOutlined />}
                        onClick={this.handleRetry}
                        className="retry-button"
                      >
                        重试
                      </Button>
                      <Button 
                        icon={<ReloadOutlined />}
                        onClick={this.handleReload}
                      >
                        刷新页面
                      </Button>
                      <Button 
                        icon={<HomeOutlined />}
                        onClick={this.handleGoHome}
                      >
                        返回首页
                      </Button>
                    </Space>
                    
                    {isDevelopment && error && (
                      <div className="error-info">
                        <Space direction="vertical" size="small" style={{ width: '100%' }}>
                          <Text strong>
                            <BugOutlined style={{ marginRight: 8, color: '#faad14' }} />
                            开发模式 - 错误详情
                          </Text>
                          <div className="error-details">
                            <Text strong>错误信息:</Text>
                            <Paragraph copyable={{ text: error.message }}>
                              {error.message}
                            </Paragraph>
                            
                            {error.stack && (
                              <>
                                <Text strong>错误堆栈:</Text>
                                <div className="error-stack">
                                  {error.stack}
                                </div>
                              </>
                            )}
                            
                            {errorInfo?.componentStack && (
                              <>
                                <Text strong style={{ marginTop: 12, display: 'block' }}>
                                  组件堆栈:
                                </Text>
                                <div className="error-stack">
                                  {errorInfo.componentStack}
                                </div>
                              </>
                            )}
                          </div>
                        </Space>
                      </div>
                    )}
                  </Space>
                }
              />
            </Card>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// 简化的错误显示组件
export const SimpleErrorDisplay: React.FC<{
  error?: string;
  onRetry?: () => void;
}> = ({ error = '加载失败', onRetry }) => (
  <div className={errorStyles}>
    <Result
      status="error"
      title="加载失败"
      subTitle={error}
      extra={
        onRetry && (
          <Button type="primary" icon={<ReloadOutlined />} onClick={onRetry}>
            重试
          </Button>
        )
      }
    />
  </div>
);

// 网络错误组件
export const NetworkErrorDisplay: React.FC<{
  onRetry?: () => void;
}> = ({ onRetry }) => (
  <div className={errorStyles}>
    <Result
      status="500"
      title="网络连接失败"
      subTitle="无法连接到服务器，请检查网络连接后重试。"
      extra={
        <Space>
          <Button type="primary" icon={<ReloadOutlined />} onClick={onRetry}>
            重试
          </Button>
          <Button icon={<HomeOutlined />} onClick={() => window.location.href = '/'}>
            返回首页
          </Button>
        </Space>
      }
    />
  </div>
);

// 权限错误组件
export const PermissionErrorDisplay: React.FC = () => (
  <div className={errorStyles}>
    <Result
      status="403"
      title="访问被拒绝"
      subTitle="您没有权限访问此页面，请联系管理员获取相应权限。"
      extra={
        <Button type="primary" icon={<HomeOutlined />} onClick={() => window.location.href = '/'}>
          返回首页
        </Button>
      }
    />
  </div>
);

export default ErrorBoundary;