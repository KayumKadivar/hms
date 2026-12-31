import { startTransition, useActionState, useCallback, useEffect, useState } from 'react';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  IdcardOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import {
  Alert,
  App,
  Button,
  Card,
  Form,
  Input,
  Modal,
  Select,
  Space,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import { getAuthHeaders } from '../utils/authHeaders';
import UserProfileModal from './UserProfileModal';

const { Title, Text } = Typography;

const ROLE_COLORS = {
  super_admin: 'purple',
  branch_admin: 'geekblue',
  doctor: 'cyan',
  head_nurse: 'magenta',
  nurse: 'green',
  receptionist: 'orange',
  pharmacist: 'gold',
};

const formatRole = (role) =>
  role
    ? role
        .split('_')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')
    : 'Unknown';

const User = ({ user }) => {
  const { message, modal } = App.useApp();
  const [users, setUsers] = useState([]);
  const [loadingList, setLoadingList] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [roles, setRoles] = useState([]);
  const [branches, setBranches] = useState([]);
  const [form] = Form.useForm();

  const [editUser, setEditUser] = useState(null);

  const allowedRoles = ['super_admin', 'branch_admin'];
  const isAllowed = allowedRoles.includes(user?.role);

  const [profileUser, setProfileUser] = useState(null);

  const fetchUsers = useCallback(async () => {
    try {
      const res = await fetch('/api/users/get-user', {
        headers: getAuthHeaders(),
      });
      const json = await res.json();
      if (res.ok) {
        setUsers(Array.isArray(json) ? json : json.data || []);
      } else {
        message.error(json.message || 'Failed to load users');
      }
    } catch {
      message.error('Unable to connect to server');
    } finally {
      setLoadingList(false);
    }
  }, [message]);

  useEffect(() => {
    let active = true;
    const loadInitialData = async () => {
      try {
        const [usersRes, branchesRes, rolesRes] = await Promise.all([
          fetch('/api/users/get-user', { headers: getAuthHeaders() }),
          fetch('/api/branches', { headers: getAuthHeaders() }),
          fetch('/api/users/roles', { headers: getAuthHeaders() }),
        ]);

        const [usersJson, branchesJson, rolesJson] = await Promise.all([
          usersRes.json(),
          branchesRes.json(),
          rolesRes.json(),
        ]);

        if (!active) return;

        if (usersRes.ok) {
          setUsers(Array.isArray(usersJson) ? usersJson : usersJson.data || []);
        } else {
          message.error(usersJson.message || 'Failed to load users');
        }

        if (branchesRes.ok) {
          setBranches(branchesJson.data || []);
        }

        if (rolesRes.ok) {
          setRoles(rolesJson.data || []);
        }
      } catch {
        if (active) message.error('Unable to connect to server');
      } finally {
        if (active) setLoadingList(false);
      }
    };

    loadInitialData();
    return () => {
      active = false;
    };
  }, [message]);

  const isSuperAdmin = user?.role === 'super_admin';

  const openCreateModal = () => {
    setEditUser(null);
    form.resetFields();
    if (!isSuperAdmin && user?.branch_id) {
      form.setFieldValue('branch_id', user.branch_id);
    }
    setIsModalOpen(true);
  };

  const openEditModal = (record) => {
    setEditUser(record);
    form.setFieldsValue({
      username: record.username,
      code: record.code,
      role_id: record.role_id,
      branch_id: record.branch_id,
    });
    setIsModalOpen(true);
  };

  const [state, submitAction, isPending] = useActionState(
    async (_prevState, values) => {
      try {
        const isEdit = Boolean(editUser);
        const url = isEdit
          ? `/api/users/edit-user/${editUser.id}`
          : '/api/users/create-user';
        const method = isEdit ? 'PUT' : 'POST';

        const payload = {
          username: values.username.trim(),
          code: values.code.trim(),
          role_id: values.role_id,
          branch_id: values.branch_id,
        };
        if (!isEdit) {
          payload.password = values.password;
        }

        const res = await fetch(url, {
          method,
          headers: getAuthHeaders(),
          body: JSON.stringify(payload),
        });

        const json = await res.json();
        if (!res.ok) {
          return { error: json.message || 'Operation failed' };
        }

        message.success(isEdit ? 'User updated successfully' : 'User created successfully');
        form.resetFields();
        setEditUser(null);
        setIsModalOpen(false);
        fetchUsers();
        return { error: '' };
      } catch {
        return { error: 'Unable to connect to server.' };
      }
    },
    { error: '' }
  );

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/users/delete-user/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      const json = await res.json();
      if (!res.ok) {
        message.error(json.message || 'Failed to delete user');
        return;
      }
      message.success('User deleted successfully');
      fetchUsers();
    } catch {
      message.error('Unable to connect to server');
    }
  };

  const confirmDelete = (record) => {
    modal.confirm({
      title: 'Delete User',
      content: `Are you sure you want to delete "${record.username}"?`,
      okText: 'Delete',
      okButtonProps: { danger: true },
      onOk: () => handleDelete(record.id),
    });
  };

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 60,
    },
    {
      title: 'Name',
      key: 'name',
      render: (_, record) =>
        record.first_name || record.last_name
          ? `${record.first_name || ''} ${record.last_name || ''}`.trim()
          : record.username,
    },
    {
      title: 'Code',
      dataIndex: 'code',
      key: 'code',
      width: 130,
      render: (val) => <Tag className="!m-0">{val}</Tag>,
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      width: 130,
      render: (role) => (
        <Tag color={ROLE_COLORS[role] || 'default'} className="!m-0">
          {formatRole(role)}
        </Tag>
      ),
    },
    {
      title: 'Branch',
      dataIndex: 'branch',
      key: 'branch',
      render: (val) => val || 'All Branches',
    },
    {
      title: 'Phone',
      dataIndex: 'phone',
      key: 'phone',
      width: 130,
      render: (val) => val || <Text type="secondary">-</Text>,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      render: (val) => val || <Text type="secondary">-</Text>,
    },
    {
      title: 'Specialization',
      dataIndex: 'specialization',
      key: 'specialization',
      render: (val) => val || <Text type="secondary">-</Text>,
    },
    ...(isAllowed
      ? [
          {
            title: 'Actions',
            key: 'actions',
            width: 110,
            align: 'center',
            fixed: 'right',
            render: (_, record) => (
              <Space size={2}>
                <Tooltip title="Profile">
                  <Button
                    type="text"
                    size="small"
                    icon={<IdcardOutlined />}
                    onClick={() => setProfileUser(record)}
                  />
                </Tooltip>
                <Tooltip title="Edit">
                  <Button
                    type="text"
                    size="small"
                    icon={<EditOutlined className="!text-sky-500" />}
                    onClick={() => openEditModal(record)}
                  />
                </Tooltip>
                <Tooltip title="Delete">
                  <Button
                    type="text"
                    size="small"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => confirmDelete(record)}
                  />
                </Tooltip>
              </Space>
            ),
          },
        ]
      : []),
  ];

  return (
    <Card className="hms-card-elevated" bordered={false}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-start gap-3">
          <div className="hms-brand-badge w-10 h-10 rounded-lg flex items-center justify-center shrink-0">
            <TeamOutlined className="text-lg" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <Title level={4} className="!m-0">
                Users &amp; Staff
              </Title>
              <Tag color="cyan" className="!m-0">
                {users.length} Active
              </Tag>
            </div>
            <Text type="secondary" className="text-xs sm:text-sm">
              Manage hospital staff accounts, roles, branch assignments, and profiles
            </Text>
          </div>
        </div>

        {isAllowed && (
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={openCreateModal}
            className="self-start sm:self-auto"
          >
            Create User
          </Button>
        )}
      </div>

      <div className="hms-table-wrap">
        <Table
          rowKey="id"
          size="small"
          bordered
          columns={columns}
          dataSource={users}
          loading={loadingList}
          scroll={{ x: 1000 }}
          pagination={
            users.length > 10
              ? { pageSize: 10, showSizeChanger: true }
              : false
          }
        />
      </div>

      <Modal
        title={editUser ? 'Edit User' : 'Create New User'}
        open={isModalOpen}
        onCancel={() => {
          setIsModalOpen(false);
          setEditUser(null);
          form.resetFields();
        }}
        footer={null}
      >
        {state.error && (
          <Alert message={state.error} type="error" showIcon className="mb-4" />
        )}

        <Form
          form={form}
          autoComplete="off"
          layout="vertical"
          onFinish={(values) => startTransition(() => submitAction(values))}
        >
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: 'Please enter username' }]}
          >
            <Input placeholder="Enter Username" autoComplete="off" />
          </Form.Item>

          <Form.Item
            label="User Code"
            name="code"
            rules={[{ required: true, message: 'Please enter unique user code' }]}
          >
            <Input placeholder="Enter user code" />
          </Form.Item>

          {!editUser && (
            <Form.Item
              label="Password"
              name="password"
              rules={[{ required: true, message: 'Please enter password' }]}
            >
              <Input.Password placeholder="Enter password" autoComplete="new-password" />
            </Form.Item>
          )}

          <Form.Item
            label="Role"
            name="role_id"
            rules={[{ required: true, message: 'Please select a role' }]}
          >
            <Select
              placeholder="Select role"
              options={roles.map((r) => ({ value: r.id, label: formatRole(r.name) }))}
            />
          </Form.Item>

          <Form.Item
            label="Branch"
            name="branch_id"
            rules={[{ required: true, message: 'Please select a branch' }]}
          >
            <Select
              placeholder="Select branch"
              disabled={!isSuperAdmin}
              options={branches.map((b) => ({
                value: b.id,
                label: `${b.name} (${b.city})`,
              }))}
            />
          </Form.Item>

          <Form.Item className="!mb-0">
            <div className="flex justify-end gap-2">
              <Button
                onClick={() => {
                  setIsModalOpen(false);
                  setEditUser(null);
                  form.resetFields();
                }}
              >
                Cancel
              </Button>
              <Button type="primary" htmlType="submit" loading={isPending}>
                {editUser ? 'Update User' : 'Create User'}
              </Button>
            </div>
          </Form.Item>
        </Form>
      </Modal>

      <UserProfileModal
        open={Boolean(profileUser)}
        userRecord={profileUser}
        onClose={() => setProfileUser(null)}
        onSaved={fetchUsers}
      />
    </Card>
  );
};

export default User;
