import { PlusOutlined } from '@ant-design/icons';
import {
  type ActionType,
  StepsForm,
  ProFormDatePicker,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { FormattedMessage, useIntl, useRequest } from '@umijs/max';
import { Button, message, Modal } from 'antd';
import React, { useState } from 'react';
import { createUser } from '@/services/ant-design-pro/api';

interface CreateFormProps {
  reload?: () => void;
}

const CreateForm: React.FC<CreateFormProps> = (props) => {
  const { reload } = props;
  const intl = useIntl();
  const [messageApi, contextHolder] = message.useMessage();
  const [visible, setVisible] = useState(false);

  const { loading, run } = useRequest(createUser, {
    manual: true,
    onSuccess: () => {
      messageApi.success(
        intl.formatMessage({
          id: 'pages.searchTable.createSuccess',
          defaultMessage: '创建成功',
        })
      );
      setVisible(false);
      console.log(reload, 'reaload...');

      reload?.();
    },
    onError: () => {
      messageApi.error(
        intl.formatMessage({
          id: 'pages.searchTable.createFailed',
          defaultMessage: '创建失败',
        })
      );
    },
  });

  return (
    <>
      {contextHolder}
      <Button
        type="primary"
        icon={<PlusOutlined />}
        onClick={() => {
          setTimeout(() => {
                console.log('reload', reload);
          }, 2000)
          setVisible(true)
        }}
      >
        <FormattedMessage id="pages.searchTable.new" defaultMessage="新建" />
      </Button>

      <StepsForm
        stepsProps={{
          size: 'small',
        }}
        stepsFormRender={(dom, submitter) => {
          return (
            <Modal
              title="新建用户"
              width={800}
              open={visible}
              onCancel={() => setVisible(false)}
              footer={submitter}
              destroyOnClose
              confirmLoading={loading}
            >
              {dom}
            </Modal>
          );
        }}
        onFinish={async (formValues: API.CurrentUser & {password: string}) => {
          // 直接使用formValues，因为字段名已经包含了正确的嵌套结构
          await run(formValues);
          return true;
        }}
      >
        <StepsForm.StepForm
          name="basic"
          title="基本信息"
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
          <ProFormText.Password
            width="md"
            name="password"
            required
            label="密码"
            placeholder="请输入密码"
            rules={[
              { required: true, message: "密码不能为空" },
              { min: 6, message: "密码长度不能少于6位" },
              { max: 50, message: "密码长度不能超过50位" }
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

export default CreateForm;
