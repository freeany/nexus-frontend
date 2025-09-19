// @ts-ignore
/* eslint-disable */
import { request } from '@umijs/max';

// API 前缀常量
const API_PREFIX = '/api/v1';

/** 获取个人资料 GET /api/v1/profile/me */
export async function getProfile(options?: { [key: string]: any }) {
  return request<{
    success: boolean;
    message: string;
    data: {
      id: number;
      firstName: string;
      lastName: string;
      realName: string;
      nickname: string;
      phone: string;
      birthday: string;
      gender: string;
      address: string;
      bio: string;
      avatar: string;
      company: string;
      position: string;
      website: string;
      wechat: string;
      qq: string;
      weibo: string;
      createdAt: string;
      updatedAt: string;
    };
  }>(`${API_PREFIX}/profile/me`, {
    method: 'GET',
    ...(options || {}),
  });
}

/** 获取用户详细信息（管理员专用） GET /api/v1/users/:id/details */
export async function getUserDetails(
  userId: number,
  options?: { [key: string]: any }
) {
  return request<{
    success: boolean;
    message: string;
    data: API.CurrentUser & {
      statistics?: {
        loginCount: number;
        registeredDays: number;
        lastActivity: string;
      };
    };
  }>(`${API_PREFIX}/users/${userId}/details`, {
    method: 'GET',
    ...(options || {}),
  });
}

/** 获取用户操作日志（管理员专用） GET /api/v1/users/:id/logs */
export async function getUserLogs(
  userId: number,
  params?: {
    page?: number;
    limit?: number;
    action?: string;
    startDate?: string;
    endDate?: string;
  },
  options?: { [key: string]: any }
) {
  return request<{
    success: boolean;
    message: string;
    data: {
      logs: Array<{
        id: number;
        action: string;
        description: string;
        ip: string;
        userAgent: string;
        createdAt: string;
      }>;
      total: number;
      page: number;
      limit: number;
    };
  }>(`${API_PREFIX}/users/${userId}/logs`, {
    method: 'GET',
    params,
    ...(options || {}),
  });
}