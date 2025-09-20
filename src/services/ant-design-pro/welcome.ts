// @ts-ignore
/* eslint-disable */
import { request } from "@umijs/max";

// API 前缀常量
const API_PREFIX = "/api/v1";

// ==================== 统计数据接口 ====================

/** 获取用户统计信息 GET /api/v1/users/statistics */
export async function getUsersStatistics(options?: { [key: string]: any }) {
  return request<API.UsersStatisticsResponse>(`${API_PREFIX}/users/statistics`, {
    method: "GET",
    ...(options || {}),
  });
}

/** 获取最近活跃用户 GET /api/v1/users/recent-active */
export async function getRecentActiveUsers(
  params?: {
    days?: number;
    limit?: number;
  },
  options?: { [key: string]: any }
) {
  return request<API.RecentActiveUsersResponse>(`${API_PREFIX}/users/recent-active`, {
    method: "GET",
    params,
    ...(options || {}),
  });
}

/** 获取角色统计信息 GET /api/v1/roles */
export async function getRolesStatistics(options?: { [key: string]: any }) {
  return request<API.RolesStatisticsResponse>(`${API_PREFIX}/roles`, {
    method: "GET",
    ...(options || {}),
  });
}

/** 获取操作日志统计 GET /api/v1/operation-logs/statistics */
export async function getOperationStatistics(
  params?: {
    startDate?: string;
    endDate?: string;
  },
  options?: { [key: string]: any }
) {
  return request<API.OperationStatisticsResponse>(`${API_PREFIX}/operation-logs/statistics`, {
    method: "GET",
    params,
    ...(options || {}),
  });
}

// ==================== 最近活动接口 ====================

/** 获取最新操作日志 GET /api/v1/operation-logs */
export async function getRecentOperationLogs(
  params?: {
    limit?: number;
    sortOrder?: "ASC" | "DESC";
  },
  options?: { [key: string]: any }
) {
  return request<API.RecentOperationLogsResponse>(`${API_PREFIX}/operation-logs`, {
    method: "GET",
    params: {
      limit: 10,
      sortOrder: "DESC",
      ...params,
    },
    ...(options || {}),
  });
}

/** 获取系统操作趋势 GET /api/v1/operation-logs/trend */
export async function getOperationTrend(
  params?: {
    days?: number;
  },
  options?: { [key: string]: any }
) {
  return request<API.OperationTrendResponse>(`${API_PREFIX}/operation-logs/trend`, {
    method: "GET",
    params: {
      days: 7,
      ...params,
    },
    ...(options || {}),
  });
}

// ==================== 用户活动报告 ====================

/** 获取用户活动报告 GET /api/v1/users/activity-report */
export async function getUserActivityReport(
  params?: {
    startDate?: string;
    endDate?: string;
  },
  options?: { [key: string]: any }
) {
  return request<API.UserActivityReportResponse>(`${API_PREFIX}/users/activity-report`, {
    method: "GET",
    params,
    ...(options || {}),
  });
}

// ==================== 快速操作相关接口 ====================

/** 批量更新用户状态 PATCH /api/v1/users/batch/status */
export async function batchUpdateUserStatus(
  body: API.BatchUpdateUserStatusRequest,
  options?: { [key: string]: any }
) {
  return request<API.BatchUpdateUserStatusResponse>(`${API_PREFIX}/users/batch/status`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    data: body,
    ...(options || {}),
  });
}

/** 清理操作日志 DELETE /api/v1/operation-logs/cleanup */
export async function cleanupOperationLogs(
  params?: {
    days?: number;
  },
  options?: { [key: string]: any }
) {
  return request<API.CleanupOperationLogsResponse>(`${API_PREFIX}/operation-logs/cleanup`, {
    method: "DELETE",
    params: {
      days: 30,
      ...params,
    },
    ...(options || {}),
  });
}

/** 搜索用户资料 GET /api/v1/profiles/search */
export async function searchUserProfiles(
  params: API.SearchUserProfilesParams,
  options?: { [key: string]: any }
) {
  return request<API.SearchUserProfilesResponse>(`${API_PREFIX}/profiles/search`, {
    method: "GET",
    params: {
      limit: 10,
      ...params,
    },
    ...(options || {}),
  });
}

/** 获取个人操作统计 GET /api/v1/operation-logs/my-stats */
export async function getMyOperationStats(
  params?: {
    days?: number;
  },
  options?: { [key: string]: any }
) {
  return request<API.MyOperationStatsResponse>(`${API_PREFIX}/operation-logs/my-stats`, {
    method: "GET",
    params: {
      days: 30,
      ...params,
    },
    ...(options || {}),
  });
}
