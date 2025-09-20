import React from 'react';
import { css, keyframes } from '@emotion/css';

// 动画关键帧定义
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const slideInLeft = keyframes`
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const slideInRight = keyframes`
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
`;

const scaleIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
`;

const pulse = keyframes`
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
`;

const shimmer = keyframes`
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
`;

// 动画样式类
export const animationStyles = {
  // 基础动画
  fadeInUp: css`
    animation: ${fadeInUp} 0.6s ease-out forwards;
  `,
  
  fadeIn: css`
    animation: ${fadeIn} 0.4s ease-out forwards;
  `,
  
  slideInLeft: css`
    animation: ${slideInLeft} 0.5s ease-out forwards;
  `,
  
  slideInRight: css`
    animation: ${slideInRight} 0.5s ease-out forwards;
  `,
  
  scaleIn: css`
    animation: ${scaleIn} 0.4s ease-out forwards;
  `,
  
  // 交互动画
  pulse: css`
    animation: ${pulse} 2s ease-in-out infinite;
  `,
  
  // 悬停效果
  hoverScale: css`
    transition: transform 0.2s ease-in-out;
    &:hover {
      transform: scale(1.02);
    }
  `,
  
  hoverLift: css`
    transition: all 0.3s ease-in-out;
    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }
  `,
  
  // 加载动画
  shimmer: css`
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    background-size: 200px 100%;
    animation: ${shimmer} 1.5s infinite;
  `,
  
  // 延迟动画
  delayedFadeIn: (delay: number) => css`
    opacity: 0;
    animation: ${fadeIn} 0.6s ease-out ${delay}s forwards;
  `,
  
  delayedSlideUp: (delay: number) => css`
    opacity: 0;
    animation: ${fadeInUp} 0.6s ease-out ${delay}s forwards;
  `,
};

// 动画容器组件
interface AnimatedContainerProps {
  children: React.ReactNode;
  animation?: keyof typeof animationStyles;
  delay?: number;
  className?: string;
}

export const AnimatedContainer: React.FC<AnimatedContainerProps> = ({
  children,
  animation = 'fadeInUp',
  delay = 0,
  className = '',
}) => {
  const animationClass = delay > 0 && animation === 'fadeInUp' 
    ? animationStyles.delayedSlideUp(delay)
    : delay > 0 && animation === 'fadeIn'
    ? animationStyles.delayedFadeIn(delay)
    : animationStyles[animation];

  return (
    <div className={`${animationClass} ${className}`}>
      {children}
    </div>
  );
};

// 卡片动画组件
interface AnimatedCardProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  hoverable?: boolean;
}

export const AnimatedCard: React.FC<AnimatedCardProps> = ({
  children,
  delay = 0,
  className = '',
  hoverable = true,
}) => {
  const cardStyles = css`
    ${animationStyles.delayedSlideUp(delay)}
    ${hoverable ? animationStyles.hoverLift : ''}
  `;

  return (
    <div className={`${cardStyles} ${className}`}>
      {children}
    </div>
  );
};

// 统计数字动画组件
interface CountUpProps {
  end: number;
  duration?: number;
  suffix?: string;
  className?: string;
}

export const CountUp: React.FC<CountUpProps> = ({
  end,
  duration = 2000,
  suffix = '',
  className = '',
}) => {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration]);

  return (
    <span className={className}>
      {count.toLocaleString()}{suffix}
    </span>
  );
};

// 进度条动画组件
interface AnimatedProgressProps {
  percent: number;
  strokeColor?: string;
  className?: string;
}

export const AnimatedProgress: React.FC<AnimatedProgressProps> = ({
  percent,
  strokeColor = '#1890ff',
  className = '',
}) => {
  const [currentPercent, setCurrentPercent] = React.useState(0);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentPercent(percent);
    }, 100);

    return () => clearTimeout(timer);
  }, [percent]);

  const progressStyles = css`
    width: 100%;
    height: 8px;
    background-color: #f0f0f0;
    border-radius: 4px;
    overflow: hidden;
    
    .progress-bar {
      height: 100%;
      background-color: ${strokeColor};
      width: ${currentPercent}%;
      transition: width 1.5s ease-out;
      border-radius: 4px;
    }
  `;

  return (
    <div className={`${progressStyles} ${className}`}>
      <div className="progress-bar" />
    </div>
  );
};

// 脉冲点动画组件
interface PulseIndicatorProps {
  color?: string;
  size?: number;
  className?: string;
}

export const PulseIndicator: React.FC<PulseIndicatorProps> = ({
  color = '#52c41a',
  size = 8,
  className = '',
}) => {
  const pulseStyles = css`
    position: relative;
    display: inline-block;
    width: ${size}px;
    height: ${size}px;
    
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: ${color};
      border-radius: 50%;
      animation: ${pulse} 2s ease-in-out infinite;
    }
    
    &::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background-color: ${color};
      border-radius: 50%;
      opacity: 0.6;
    }
  `;

  return <div className={`${pulseStyles} ${className}`} />;
};

export default {
  AnimatedContainer,
  AnimatedCard,
  CountUp,
  AnimatedProgress,
  PulseIndicator,
  animationStyles,
};