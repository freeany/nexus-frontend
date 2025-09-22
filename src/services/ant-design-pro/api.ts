// @ts-ignore
/* eslint-disable */
import { request } from '@umijs/max';

// API 前缀常量
const API_PREFIX = '/api/v1';

/** 获取当前的用户 GET /api/v1/currentUser */
export async function currentUser(options?: { [key: string]: any }) {
  return request<{
    data: API.CurrentUser;
  }>(`${API_PREFIX}/users/me`, {
    method: 'GET',
    ...(options || {}),
  });
}

/** 退出登录接口 POST /api/v1/login/outLogin */
export async function outLogin(options?: { [key: string]: any }) {
  return request<Record<string, any>>(`${API_PREFIX}/auth/logout`, {
    method: 'POST',
    ...(options || {}),
  });
}

/** 登录接口 POST /api/v1/login/account */
export async function login(body: API.LoginParams, options?: { [key: string]: any }) {
  return request<API.LoginResult>(`${API_PREFIX}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

/** 删除用户 DELETE /api/v1/users/:id */
export async function deleteUser(
  userId: number,
  options?: { [key: string]: any }
) {
  return request<{ success: boolean; message?: string }>(`${API_PREFIX}/users/${userId}`, {
    method: 'DELETE',
    ...(options || {}),
  });
}

/** 此处后端没有提供注释 GET /api/v1/notices */
export async function getNotices(options?: { [key: string]: any }) {
  return request<API.NoticeIconList>(`${API_PREFIX}/notices`, {
    method: 'GET',
    ...(options || {}),
  });
}

export async function userList(
  params?: API.UserListParams,
  options?: { [key: string]: any }
) {
  const paramsData = {
    page: params?.current,
    limit: params?.pageSize,
    ...params
  }
  delete paramsData.current;
  delete paramsData.pageSize;
  
  const response = await request<API.UserListResponse>(`${API_PREFIX}/users`, {
    method: 'GET',
    params: paramsData,
    ...(options || {}),
  });

  return {
    data: response.data || [],
    success: true,
    total: response.total || 0,
  };
}

/** 根据ID获取用户信息 GET /api/v1/users/:id */
export async function getUserById(
  userId: number,
  options?: { [key: string]: any }
) {
  return request<API.CurrentUser>(`${API_PREFIX}/users/${userId}`, {
    method: 'GET',
    ...(options || {}),
  });
}

/** 创建新用户 POST /api/v1/users */
export async function createUser(
  body: {
    username: string;
    email: string;
    password: string;
    isActive?: boolean;
    profile?: Partial<API.UserProfile>;
  },
  options?: { [key: string]: any }
) {
  return request<{
    message: string;
    data: API.CurrentUser;
  }>(`${API_PREFIX}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}

export async function updateUser(
  userId: number,
  body: Partial<API.CurrentUser>,
  options?: { [key: string]: any }
) {
  return request<API.CurrentUser>(`${API_PREFIX}/users/${userId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    data: body,
    ...(options || {}),
  });
}


/** 获取规则列表 GET /api/v1/rule */
export async function rule(
  params: {
    // query
    /** 当前的页码 */
    current?: number;
    /** 页面的容量 */
    pageSize?: number;
  },
  options?: { [key: string]: any },
) {
  return request<API.RuleList>(`/api/rule`, {
    method: 'GET',
    params: {
      ...params,
    },
    ...(options || {}),
  });
}

/** 更新规则 PUT /api/v1/rule */
export async function updateRule(options?: { [key: string]: any }) {
  return request<API.RuleListItem>(`/api/rule`, {
    method: 'POST',
    data: {
      method: 'update',
      ...(options || {}),
    },
  });
}

/** 新建规则 POST /api/v1/rule */
export async function addRule(options?: { [key: string]: any }) {
  return request<API.RuleListItem>(`${API_PREFIX}/rule`, {
    method: 'POST',
    data: {
      method: 'post',
      ...(options || {}),
    },
  });
}

/** 删除规则 DELETE /api/v1/rule */
export async function removeRule(options?: { [key: string]: any }) {
  return request<Record<string, any>>(`${API_PREFIX}/rule`, {
    method: 'POST',
    data: {
      method: 'delete',
      ...(options || {}),
    },
  });
}
