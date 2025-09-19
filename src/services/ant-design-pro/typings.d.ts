// @ts-ignore
/* eslint-disable */

declare namespace API {
  type CurrentUser = {
    id: number;
    username: string;
    email: string;
    isActive: boolean;
    lastLoginAt: string;
    createdAt: string;
    updatedAt: string;
    profile: {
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
    roles: Array<{
      id: number;
      name: string;
      description: string;
      permissions: string[];
    }>;
  };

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

  type PageParams = {
    current?: number;
    pageSize?: number;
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

  type NoticeIconItemType = 'notification' | 'message' | 'event';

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
}
