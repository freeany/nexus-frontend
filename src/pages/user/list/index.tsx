import { userList, deleteUser } from "@/services/ant-design-pro/api";
import { EllipsisOutlined, PlusOutlined } from "@ant-design/icons";
import type { ActionType, ProColumns } from "@ant-design/pro-components";
import { ProTable } from "@ant-design/pro-components";
import { FormattedMessage } from "@umijs/max";
import { Button, Dropdown, Switch, message, Modal } from "antd";
import { useRef } from "react";
import UpdateForm from "./components/UpdateForm";
import CreateForm from "./components/CreateForm";

export default () => {
  const actionRef = useRef<ActionType | null>(null);

  const reload = () => {
     actionRef.current?.reload()
  }

  const handleDelete = async (record: API.User) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除用户 "${record.username}" 吗？此操作不可恢复。`,
      okText: '确认',
      cancelText: '取消',
      okType: 'danger',
      onOk: async () => {
        try {
          await deleteUser(record.id);
          message.success('删除成功');
          reload();
        } catch (error) {
          message.error('删除失败，请重试');
        }
      },
    });
  };
  const columns: ProColumns<API.User>[] = [
    {
      dataIndex: "index",
      valueType: "indexBorder",
      width: 48,
    },
    {
      title: "用户名",
      dataIndex: "username",
      copyable: true,
    },
    {
      title: "邮箱",
      dataIndex: "email",
      // copyable: true,
    },
    {
      title: "手机号",
      key: "phone",
      // 新版antd pro 写法 支持通过数组访问嵌套数据
      dataIndex: ["profile", "phone"],
      valueType: "text",
    },
    // {
    //   title: "头像",
    //   key: "avatar",
    //   dataIndex: ['profile', 'avatar'],
    //   valueType: "text",
    //   hideInSearch: true,
    // },
    {
      title: "角色",
      key: "roles",
      dataIndex: "roles",
      render: (_, record) => {
        return record.roles.map((role) => role.name).join("/");
      },
      valueType: "text",
      hideInSearch: true,
    },
    {
      title: "状态",
      key: "isActive",
      dataIndex: "isActive",
      valueType: "select",
      valueEnum: {
        true: {
          text: "已激活",
          status: "Success",
        },
        false: {
          text: "未激活",
          status: "Error",
        },
      },
      render: (_, record) => (
        // <Space>
        //    <Tag color={record.isActive ? 'success' : 'error'} key={record.isActive ? 'success' : 'error'}>
        //       {record.isActive ? '已激活' : '未激活'}
        //     </Tag>
        // </Space>
        <Switch
          key={String(record.isActive)}
          defaultChecked={record.isActive}
          onChange={(e) => console.log(e)}
        />
      ),
    },
    {
      title: "最后一次登录时间",
      // 登录时间可能重复
      key: "lastLoginAt",
      dataIndex: "lastLoginAt",
      valueType: "dateTime",
      sorter: true,
      search: false,
      fieldProps: {
        format: "YYYY-MM-DD HH:mm:ss",
      },
    },
    // {
    //   title: "更新时间",
    //   key: "updatedAt",
    //   dataIndex: "updatedAt",
    //   valueType: "dateTime",
    //   sorter: true,
    //   hideInSearch: true,
    //   fieldProps: {
    //     format: "YYYY-MM-DD HH:mm:ss"
    //   }
    // },
    {
      title: "创建时间",
      dataIndex: "createdAt",
      valueType: "date",
      hideInSearch: true,
      fieldProps: {
        format: "YYYY-MM-DD HH:mm:ss",
      },
    },
    {
      title: "创建日期范围",
      dataIndex: "createdAtRange",
      valueType: "dateRange",
      hideInTable: true,
      search: {
        transform: (value) => {
          return {
            startDate: value[0],
            endDate: value[1],
          };
        },
      },
      fieldProps: {
        format: "YYYY-MM-DD",
        style: { width: '260px' },
      },
      formItemProps: {
        style: { width: '300px' },
      },
    },
    {
      title: (
        <FormattedMessage
          id="pages.searchTable.titleOption"
          defaultMessage="Operating"
        />
      ),
      dataIndex: "option",
      valueType: "option",
      render: (_, record) => [
        <UpdateForm
          trigger={<a>编辑</a>}
          key="edit"
          onOk={() => {
            reload()
          }}
          values={record}
        />,
        <a
          key="delete"
          style={{ color: '#ff4d4f' }}
          onClick={() => handleDelete(record)}
        >
          删除
        </a>,
      ],
    },
  ];
  return (
    <ProTable<API.User, API.UserListParams>
      columns={columns}
      actionRef={actionRef}
      cardBordered
      search={{
        labelWidth: 120,
      }}
      request={userList}
      rowKey="id"
      options={{
        setting: {
          listsHeight: 400,
        },
      }}
      pagination={{
        pageSize: 5,
        onChange: (page) => console.log(page),
      }}
      dateFormatter="string"
      toolBarRender={() => [
        <CreateForm
          key="button"
          reload={reload}
        />,
        <Dropdown
          key="menu"
          menu={{
            items: [
              {
                label: "1st item",
                key: "1",
              },
              {
                label: "2nd item",
                key: "2",
              },
              {
                label: "3rd item",
                key: "3",
              },
            ],
          }}
        >
          <Button>
            <EllipsisOutlined />
          </Button>
        </Dropdown>,
      ]}
    />
  );
};
