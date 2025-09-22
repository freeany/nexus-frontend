// @ts-ignore
/* eslint-disable */

declare namespace API {
  type UserProfile = {
    id: number;
    firstName: string;
    lastName: string;
    phone: string;
    birthday: string;
    gender: string;
    address: string;
    bio: string;
    avatar: string;
    company: string;
    position: string;
  };
  type UserRole = {
    id: number;
    name: string;
    description: string;
    permissions: string[];
  };
  // 当前用户的ts类型
  type CurrentUser = {
    id: number;
    username: string;
    email: string;
    isActive: boolean;
    lastLoginAt: string;
    createdAt: string;
    updatedAt: string;
    profile: UserProfile;
    roles: UserRole[];
  };

  // 返回的登录结果的ts类型
  type LoginResult = {
    code: number;
    accessToken: string;
    user: {
      id: number;
      username: string;
      email: string;
      roles: string[];
      isActive: true;
    };
    autoLogin: boolean | undefined;
    type: string | undefined;
  };

  // pageNum,pageSize, 关于page的ts类型
  type PageParams = {
    pageSize: number;
    current: number;
  };

  type RuleListItem = {
    key?: number;
    disabled?: boolean;
    href?: string;
    avatar?: string;
    name?: string;
    owner?: string;
    desc?: string;
    callNo?: number;
    status?: number;
    updatedAt?: string;
    createdAt?: string;
    progress?: number;
  };

  type RuleList = {
    data?: RuleListItem[];
    /** 列表的内容总数 */
    total?: number;
    success?: boolean;
  };

  type FakeCaptcha = {
    code?: number;
    status?: string;
  };

  // 登录的入参类型
  type LoginParams = {
    username?: string;
    password?: string;
    autoLogin?: boolean;
    type?: string;
  };

  type ErrorResponse = {
    /** 业务约定的错误码 */
    errorCode: string;
    /** 业务上的错误信息 */
    errorMessage?: string;
    /** 业务上的请求是否成功 */
    success?: boolean;
  };

  type NoticeIconList = {
    data?: NoticeIconItem[];
    /** 列表的内容总数 */
    total?: number;
    success?: boolean;
  };

  type NoticeIconItemType = "notification" | "message" | "event";

  type NoticeIconItem = {
    id?: string;
    extra?: string;
    key?: string;
    read?: boolean;
    avatar?: string;
    title?: string;
    status?: string;
    datetime?: string;
    description?: string;
    type?: NoticeIconItemType;
  };

  // ==================== Welcome页面相关的API接口类型 ====================

  /** 用户统计信息 */
  type StatisticsData = {
    totalUsers: number;
    activeUsers: number;
    newUsersToday: number;
    newUsersThisWeek: number;
    newUsersThisMonth: number;
    usersByRole: Record<string, number>;
    userGrowthTrend: Array<{
      date: string;
      count: number;
    }>;
  };
  type UsersStatisticsResponse = {
    message: string;
    data: StatisticsData;
  };

  /** 最近活跃用户响应 */
  type RecentActiveUsersResponse = {
    message: string;
    data: Array<{
      id: number;
      username: string;
      email: string;
      lastLoginAt: string;
      isActive: boolean;
      roles: string[];
    }>;
  };

  /** 角色统计信息响应 */
  type RolesStatisticsResponse = {
    message: string;
    data: Array<{
      id: number;
      name: string;
      description: string;
      userCount: number;
      permissions: string[];
    }>;
  };

  /** 操作日志统计响应 */
  type OperationStatisticsResponse = {
    message: string;
    data: {
      totalOperations: number;
      todayOperations: number;
      successRate: number;
      failureRate: number;
      operationsByType: Record<string, number>;
      operationsByUser: Array<{
        userId: number;
        username: string;
        count: number;
      }>;
      operationTrend: Array<{
        date: string;
        count: number;
        successCount: number;
        failureCount: number;
      }>;
    };
  };

  /** 最新操作日志响应 */
  type RecentOperationLogsResponse = {
    message: string;
    data: Array<{
      id: number;
      action: string;
      resource: string;
      resourceId: number;
      status: "SUCCESS" | "FAILED";
      ipAddress: string;
      userAgent: string;
      createdAt: string;
      user: {
        id: number;
        username: string;
        email: string;
      };
    }>;
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };

  /** 操作趋势响应 */
  type OperationTrendResponse = {
    message: string;
    data: {
      trend: Array<{
        date: string;
        count: number;
        successCount: number;
        failureCount: number;
      }>;
      summary: {
        totalOperations: number;
        averagePerDay: number;
        peakDay: string;
        peakCount: number;
      };
    };
  };

  /** 用户活动报告响应 */
  type UserActivityReportResponse = {
    message: string;
    data: {
      totalUsers: number;
      activeUsers: number;
      inactiveUsers: number;
      newUsers: number;
      usersByRole: Record<string, number>;
      loginStats: {
        totalLogins: number;
        uniqueLogins: number;
        averageSessionDuration: number;
      };
      topActiveUsers: Array<{
        id: number;
        username: string;
        email: string;
        loginCount: number;
        lastLoginAt: string;
      }>;
    };
  };

  /** 批量更新用户状态请求体 */
  type BatchUpdateUserStatusRequest = {
    userIds: number[];
    isActive: boolean;
  };

  /** 批量更新用户状态响应 */
  type BatchUpdateUserStatusResponse = {
    message: string;
    data: {
      updatedCount: number;
      failedCount: number;
      errors?: string[];
    };
  };

  /** 清理操作日志响应 */
  type CleanupOperationLogsResponse = {
    message: string;
    data: {
      deletedCount: number;
    };
  };

  /** 搜索用户资料请求参数 */
  type SearchUserProfilesParams = {
    keyword: string;
    limit?: number;
  };

  /** 搜索用户资料响应 */
  type SearchUserProfilesResponse = {
    message: string;
    data: Array<{
      id: number;
      userId: number;
      realName: string;
      avatar: string;
      bio: string;
      location: string;
      website: string;
      user: {
        id: number;
        username: string;
        email: string;
        isActive: boolean;
      };
    }>;
  };

  /** 个人操作统计响应 */
  type MyOperationStatsResponse = {
    message: string;
    data: {
      totalOperations: number;
      operationsByType: Record<string, number>;
      operationsByDay: Array<{
        date: string;
        count: number;
      }>;
      mostActiveHour: number;
      successRate: number;
    };
  };

  // user-list页面

  type User = {
    id: number;
    username: string;
    email: string;
    isActive: boolean;
    lastLoginAt: string;
    createdAt: string;
    updatedAt: string;
    profile: UserProfile;
    roles: UserRole[];
  };

  type UserListResponse = {
    message: string;
    data: User[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };

  type UserListParams = {
    username?: string;
    email?: string;
    phone?: string;
    isActive?: boolean;
    search?: string;
    sortBy?: string;
    sortOrder?: string;
    startTime?: string;
    endTime?: string;
  } & PageParams;
}
