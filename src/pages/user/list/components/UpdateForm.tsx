import { updateUser, getUserById } from "@/services/ant-design-pro/api";
import {
  StepsForm,
  ProFormDatePicker,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useIntl, useRequest } from "@umijs/max";
import { message, Modal } from 'antd';
import React, { useState, useEffect } from "react";

export type UpdateFormProps = {
  trigger?: React.ReactElement<any>;
  onOk?: () => void;
  values: Partial<API.CurrentUser> & { id: number };
};

const UpdateForm: React.FC<UpdateFormProps> = ({trigger, onOk, values }) => {
  const intl = useIntl();
  const [messageApi, contextHolder] = message.useMessage();
  const [visible, setVisible] = useState(false);
  const [initialValues, setInitialValues] = useState<Partial<API.CurrentUser>>(values);

  // 获取用户详细信息的请求
  const { loading: fetchLoading, run: fetchUserDetails } = useRequest(getUserById, {
    manual: true,
    onSuccess: (result: any) => {
      // result 直接是 API 返回的数据结构 {success, message, data}
      setInitialValues(result);
    },
    onError: (error) => {
      console.error('获取用户详情失败:', error);
      message.error('获取用户详情失败，请重试');
    },
  });

  // 当弹窗打开时，如果有用户ID，则获取详细信息
  useEffect(() => {
    if (visible && values.id) {
      fetchUserDetails(values.id);
    }
  }, [visible, values.id, fetchUserDetails]);

  const { loading, run } = useRequest(updateUser, {
    manual: true,
    onSuccess: () => {
      messageApi.success(
        intl.formatMessage({
          id: "pages.searchTable.updateSuccess",
          defaultMessage: "更新成功",
        })
      );
      setVisible(false);
      console.log('onOk', onOk);

      onOk?.();
    },
    onError: () => {
      messageApi.error(
        intl.formatMessage({
          id: "pages.searchTable.updateFailed",
          defaultMessage: "更新失败",
        })
      );
    },
  });

  return (
    <>
      {contextHolder}
      <div onClick={() => setVisible(true)}>{trigger}</div>
      <StepsForm
        stepsProps={{
          size: 'small',
        }}
        stepsFormRender={(dom, submitter) => {
          return (
            <Modal
              title="编辑用户"
              width={800}
              open={visible}
              onCancel={() => setVisible(false)}
              footer={submitter}
              destroyOnClose
              confirmLoading={loading}
            >
              {fetchLoading ? (
                <div style={{ textAlign: 'center', padding: '50px 0' }}>
                  <span>正在加载用户信息...</span>
                </div>
              ) : (
                dom
              )}
            </Modal>
          );
        }}
        onFinish={async (formValues: API.CurrentUser) => {
          // 直接使用formValues，因为字段名已经包含了正确的嵌套结构
          await run(values.id, formValues);
          return true;
        }}
      >
        <StepsForm.StepForm
          name="basic"
          title="基本信息"
          initialValues={initialValues}
        >
          <ProFormText
            width="md"
            name="username"
            required
            label="用户名"
            placeholder="请输入用户名"
            rules={[
              { required: true, message: "用户名不能为空" },
              { min: 3, message: "用户名长度不能少于3位" },
              { max: 50, message: "用户名长度不能超过50位" }
            ]}
          />
          <ProFormText
            width="md"
            name="email"
            required
            label="邮箱"
            placeholder="请输入邮箱"
            rules={[
              { required: true, message: "邮箱不能为空" },
              { type: "email", message: "邮箱格式不正确" },
              { max: 100, message: "邮箱长度不能超过100位" }
            ]}
          />
          <ProFormSwitch
            name="isActive"
            label="是否激活"
            initialValue={true}
          />
        </StepsForm.StepForm>

        <StepsForm.StepForm
          name="profile"
          title="个人信息"
          initialValues={initialValues}
        >
          <ProFormText
            width="md"
            name={['profile', 'realName']}
            label="真实姓名"
            placeholder="请输入真实姓名"
            rules={[
              { max: 50, message: "真实姓名长度不能超过50位" }
            ]}
          />
          <ProFormText
            width="md"
            name={['profile', 'nickname']}
            label="昵称"
            placeholder="请输入昵称"
            rules={[
              { max: 20, message: "昵称长度不能超过20位" }
            ]}
          />
          <ProFormText
            width="md"
            name={['profile', 'phone']}
            label="手机号"
            placeholder="请输入手机号"
            rules={[
              { pattern: /^1[3-9]\d{9}$/, message: "请输入有效的手机号码" }
            ]}
          />
          <ProFormSelect
            width="md"
            name={['profile', 'gender']}
            label="性别"
            placeholder="请选择性别"
            options={[
              { label: "男", value: "male" },
              { label: "女", value: "female" },
              { label: "其他", value: "other" }
            ]}
            rules={[
              { enum: ['male', 'female', 'other'], message: "性别必须是 male、female 或 other" }
            ]}
          />
          <ProFormDatePicker
            width="md"
            name={['profile', 'birthday']}
            label="出生日期"
            placeholder="请选择出生日期"
          />
          <ProFormText
            width="md"
            name={['profile', 'address']}
            label="地址"
            placeholder="请输入地址"
            rules={[
              { max: 100, message: "地址长度不能超过100位" }
            ]}
          />
          <ProFormTextArea
            name={['profile', 'bio']}
            label="个人简介"
            placeholder="请输入个人简介"
            rules={[
              { max: 200, message: "个人简介长度不能超过200位" }
            ]}
          />
          <ProFormText
            width="md"
            name={['profile', 'avatar']}
            label="头像URL"
            placeholder="请输入头像URL"
            rules={[
              { type: "url", message: "请输入有效的头像URL" }
            ]}
          />
        </StepsForm.StepForm>

        <StepsForm.StepForm
          name="work"
          title="工作信息"
          initialValues={initialValues}
        >
          <ProFormText
            width="md"
            name={['profile', 'company']}
            label="公司名称"
            placeholder="请输入公司名称"
            rules={[
              { max: 50, message: "公司名称长度不能超过50位" }
            ]}
          />
          <ProFormText
            width="md"
            name={['profile', 'position']}
            label="职位"
            placeholder="请输入职位"
            rules={[
              { max: 50, message: "职位名称长度不能超过50位" }
            ]}
          />
          <ProFormText
            width="md"
            name={['profile', 'website']}
            label="个人网站"
            placeholder="请输入个人网站URL"
            rules={[
              { type: "url", message: "请输入有效的网站URL" }
            ]}
          />
        </StepsForm.StepForm>

        <StepsForm.StepForm
          name="social"
          title="社交账号"
          initialValues={initialValues}
        >
          <ProFormText
            width="md"
            name={['profile', 'wechat']}
            label="微信号"
            placeholder="请输入微信号"
            rules={[
              { max: 50, message: "微信号长度不能超过50位" }
            ]}
          />
          <ProFormText
            width="md"
            name={['profile', 'qq']}
            label="QQ号"
            placeholder="请输入QQ号"
            rules={[
              { max: 50, message: "QQ号长度不能超过50位" }
            ]}
          />
          <ProFormText
            width="md"
            name={['profile', 'weibo']}
            label="微博账号"
            placeholder="请输入微博账号"
            rules={[
              { max: 50, message: "微博账号长度不能超过50位" }
            ]}
          />
        </StepsForm.StepForm>
      </StepsForm>
    </>
  );
};

export default UpdateForm;
