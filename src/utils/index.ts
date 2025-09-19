/**
 * Token管理工具函数
 */

const TOKEN_KEY = 'token';

/**
 * 设置token到localStorage
 * @param token - 要存储的token值
 */
export const setToken = (token: string): void => {
  localStorage.setItem(TOKEN_KEY, token);
};

/**
 * 从localStorage获取token
 * @returns token值或null
 */
export const getToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY);
};

/**
 * 从localStorage移除token
 */
export const removeToken = (): void => {
  localStorage.removeItem(TOKEN_KEY);
};

/**
 * 检查是否存在token
 * @returns 是否存在token
 */
export const hasToken = (): boolean => {
  return !!getToken();
};