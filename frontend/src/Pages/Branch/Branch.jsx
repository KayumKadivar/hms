import { startTransition, useActionState, useEffect, useState } from 'react';
import {
  DeleteOutlined,
  EditOutlined,
  EyeOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import {
  Alert,
  App,
  Button,
  Card,
  Descriptions,
  Form,
  Input,
  Modal,
  Space,
  Table,
  Tooltip,
  Typography,
} from 'antd';

import { getAuthHeaders } from '../../utils/authHeaders';

const { Title } = Typography;

export default function Branch({ user }) {
  const { message, modal } = App.useApp();
  const [branches, setBranches] = useState([]);
  const [loadingList, setLoadingList] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBranch, setEditingBranch] = useState(null);
  const [viewingBranch, setViewingBranch] = useState(null);
  const [form] = Form.useForm();

  const allowedRoles = ['super_admin', 'branch_admin'];
  const isAllowed = allowedRoles.includes(user?.role);

  const fetchBranches = async () => {
    setLoadingList(true);
    try {
      const res = await fetch('/api/branches', {
        headers: getAuthHeaders(),
      });
      const json = await res.json();
      if (res.ok) {
        setBranches(Array.isArray(json) ? json : json.data || []);
      } else {
        message.error(json.message || 'Failed to load branches');
      }
    } catch {
      message.error('Unable to connect to server');
    } finally {
      setLoadingList(false);
    }
  };

  useEffect(() => {
    fetchBranches();
  }, []);

  const openCreateModal = () => {
    setEditingBranch(null);
    form.resetFields();
    setIsFormOpen(true);
  };

  const openEditModal = (record) => {
    setEditingBranch(record);
    form.setFieldsValue({
      name: record.name,
      city: record.city,
      address: record.address || '',
    });
    setIsFormOpen(true);
  };

  const [state, submitAction, isPending] = useActionState(
    async (_prevState, values) => {
      try {
        const isEdit = Boolean(editingBranch);
        const url = isEdit
          ? `/api/branches/${editingBranch.id}`
          : '/api/branches';
        const method = isEdit ? 'PUT' : 'POST';

        const res = await fetch(url, {
          method,
          headers: getAuthHeaders(),
          body: JSON.stringify({
            name: values.name.trim(),
            city: values.city.trim(),
            address: values.address?.trim() || '',
          }),
        });

        const json = await res.json();
        if (!res.ok) {
          return { error: json.message || 'Operation failed' };
        }

        const savedBranch = json.data || json;
        if (isEdit) {
          setBranches((prev) =>
            prev.map((b) => (b.id === savedBranch.id ? savedBranch : b))
          );
          message.success('Branch updated successfully');
        } else {
          setBranches((prev) => [savedBranch, ...prev]);
          message.success('Branch created successfully');
        }

        form.resetFields();
        setEditingBranch(null);
        setIsFormOpen(false);
        return { error: '' };
      } catch {
        return { error: 'Unable to connect to server.' };
      }
    },
    { error: '' }
  );

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`/api/branches/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(),
      });
      const json = await res.json();
      if (!res.ok) {
        message.error(json.message || 'Failed to delete branch');
        return;
      }
      setBranches((prev) => prev.filter((b) => b.id !== id));
      message.success('Branch deleted successfully');
    } catch {
      message.error('Unable to connect to server');
    }
  };

  const confirmDelete = (record) => {
    modal.confirm({
      title: 'Delete Branch',
      content: `Are you sure you want to delete "${record.name}"?`,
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
      width: 70,
    },
    {
      title: 'Branch Name',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'City',
      dataIndex: 'city',
      key: 'city',
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
      render: (val) => val,
    },
    {
      title: 'Created At',
      dataIndex: 'create_at',
      key: 'create_at',
      render: (val) =>
        val
          ? new Date(val).toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })
          : '',
    },
    {
      title: 'Actions',
      key: 'actions',
      width: isAllowed ? 140 : 80,
      align: 'center',
      render: (_, record) => (
        <Space size={0}>
          <Tooltip title="View">
            <Button
              type="text"
              size="small"
              icon={<EyeOutlined />}
              onClick={() => setViewingBranch(record)}
            />
          </Tooltip>
          {isAllowed && (
            <>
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
            </>
          )}
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <Title level={3} className="!m-0">
          Branches
        </Title>
        {isAllowed && (
          <Button type="primary" icon={<PlusOutlined />} onClick={openCreateModal}>
            Add Branch
          </Button>
        )}
      </div>

      <Table
        rowKey="id"
        size="small"
        bordered
        columns={columns}
        dataSource={branches}
        loading={loadingList}
        pagination={branches.length > 10 ? { pageSize: 10, showSizeChanger: true } : false}
      />

      {/* Create / Edit Modal */}
      <Modal
        title={editingBranch ? 'Edit Branch' : 'Add New Branch'}
        open={isFormOpen}
        onCancel={() => {
          setIsFormOpen(false);
          setEditingBranch(null);
        }}
        footer={null}
      >
        {state.error && (
          <Alert message={state.error} type="error" showIcon className="mb-4" />
        )}

        <Form
          form={form}
          layout="vertical"
          onFinish={(values) => startTransition(() => submitAction(values))}
        >
          <Form.Item
            label="Branch Name"
            name="name"
            rules={[{ required: true, message: 'Please enter branch name' }]}
          >
            <Input placeholder="Enter Branch Name" />
          </Form.Item>

          <Form.Item
            label="City"
            name="city"
            rules={[{ required: true, message: 'Please enter city' }]}
          >
            <Input placeholder="Enter City Name" />
          </Form.Item>

          <Form.Item label="Address" name="address">
            <Input.TextArea rows={3} placeholder="Enter branch address" />
          </Form.Item>

          <Form.Item className="!mb-0">
            <div className="flex justify-end gap-2">
              <Button
                onClick={() => {
                  setIsFormOpen(false);
                  setEditingBranch(null);
                }}
              >
                Cancel
              </Button>
              <Button type="primary" htmlType="submit" loading={isPending}>
                {editingBranch ? 'Update Branch' : 'Create Branch'}
              </Button>
            </div>
          </Form.Item>
        </Form>
      </Modal>

      {/* View Modal */}
      <Modal
        title="Branch Details"
        open={Boolean(viewingBranch)}
        onCancel={() => setViewingBranch(null)}
        footer={[
          <Button key="close" onClick={() => setViewingBranch(null)}>
            Close
          </Button>,
        ]}
      >
        {viewingBranch && (
          <Descriptions bordered column={1} size="small">
            <Descriptions.Item label="ID">{viewingBranch.id}</Descriptions.Item>
            <Descriptions.Item label="Branch Name">
              {viewingBranch.name}
            </Descriptions.Item>
            <Descriptions.Item label="City">{viewingBranch.city}</Descriptions.Item>
            <Descriptions.Item label="Address">
              {viewingBranch.address || '-'}
            </Descriptions.Item>
          </Descriptions>
        )}
      </Modal>
    </div>
  );
}
