import { startTransition, useActionState, useEffect, useState } from 'react';
import {
  Alert,
  App,
  Avatar,
  Button,
  Col,
  Divider,
  Form,
  Input,
  InputNumber,
  Modal,
  Row,
  Select,
  Spin,
  Tag,
  Typography,
} from 'antd';
import { getAuthHeaders } from '../utils/authHeaders';

const { Text } = Typography;

const formatRole = (role) =>
  role
    ? role
        .split('_')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')
    : '';

export default function UserProfileModal({ open, userRecord, onClose, onSaved }) {
  const { message } = App.useApp();
  const [form] = Form.useForm();
  const [loadingProfile, setLoadingProfile] = useState(false);

  useEffect(() => {
    if (!open || !userRecord?.id) return;

    const loadProfile = async () => {
      setLoadingProfile(true);
      form.resetFields();
      try {
        const res = await fetch(`/api/users/${userRecord.id}/user-profile`, {
          headers: getAuthHeaders(),
        });
        const json = await res.json();
        if (res.ok && json.data) {
          form.setFieldsValue({
            ...json.data,
            dob: json.data.dob ? json.data.dob.slice(0, 10) : '',
            joining_date: json.data.joining_date ? json.data.joining_date.slice(0, 10) : '',
          });
        }
      } catch {
        message.error('Failed to load profile');
      } finally {
        setLoadingProfile(false);
      }
    };

    loadProfile();
  }, [open, userRecord, form, message]);

  const [state, submitAction, isPending] = useActionState(
    async (_prevState, values) => {
      try {
        const res = await fetch(`/api/users/${userRecord.id}/user-profile`, {
          method: 'PUT',
          headers: getAuthHeaders(),
          body: JSON.stringify(values),
        });
        const json = await res.json();
        if (!res.ok) {
          return { error: json.message || 'Failed to save profile' };
        }
        message.success('Profile saved successfully');
        onSaved?.();
        onClose();
        return { error: '' };
      } catch {
        return { error: 'Unable to connect to server.' };
      }
    },
    { error: '' }
  );

  const initials = (userRecord?.username || '?')
    .replace(/^Dr\.\s*/i, '')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase();

  return (
    <Modal
      title={null}
      open={open}
      onCancel={onClose}
      footer={null}
      width={680}
      destroyOnClose
    >
      <div className="flex items-center gap-3 pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">
        <Avatar size={48} className="!bg-sky-600 font-semibold shrink-0">
          {initials}
        </Avatar>
        <div className="min-w-0">
          <div className="text-lg font-semibold text-slate-900 dark:text-slate-100 leading-tight truncate">
            {userRecord?.first_name
              ? `${userRecord.first_name} ${userRecord.last_name || ''}`.trim()
              : userRecord?.username}
          </div>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <Tag color="blue" className="!m-0">
              {formatRole(userRecord?.role)}
            </Tag>
            <Tag className="!m-0">{userRecord?.code}</Tag>
            <Text type="secondary" className="text-xs">
              {userRecord?.branch || 'All Branches'}
            </Text>
          </div>
        </div>
      </div>

      {state.error && (
        <Alert message={state.error} type="error" showIcon className="mb-4" />
      )}

      <Spin spinning={loadingProfile}>
        <Form
          form={form}
          layout="vertical"
          onFinish={(values) => startTransition(() => submitAction(values))}
        >
          <Divider orientation="left" orientationMargin={0} className="!mt-0 !mb-3 !text-xs !text-slate-500 dark:!text-slate-400">
            Personal Details
          </Divider>

          <Row gutter={12}>
            <Col span={12}>
              <Form.Item
                label="First Name"
                name="first_name"
                rules={[{ required: true, message: 'First name is required' }]}
              >
                <Input placeholder="Enter first name" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Last Name" name="last_name">
                <Input placeholder="Enter last name" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item label="Phone" name="phone">
                <Input placeholder="Enter phone number" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Email" name="email">
                <Input type="email" placeholder="Enter email" />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item label="Gender" name="gender">
                <Select
                  placeholder="Select gender"
                  options={[
                    { value: 'male', label: 'Male' },
                    { value: 'female', label: 'Female' },
                    { value: 'other', label: 'Other' },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Date of Birth" name="dob">
                <Input type="date" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Joining Date" name="joining_date">
                <Input type="date" />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item label="Address" name="address">
                <Input.TextArea rows={2} placeholder="Enter address" />
              </Form.Item>
            </Col>
          </Row>

          <Divider orientation="left" orientationMargin={0} className="!mt-1 !mb-3 !text-xs !text-slate-500 dark:!text-slate-400">
            Professional Details
          </Divider>

          <Row gutter={12}>
            <Col span={12}>
              <Form.Item label="Specialization" name="specialization">
                <Input placeholder="e.g. Cardiology" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Qualification" name="qualification">
                <Input placeholder="e.g. MBBS, MD" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Experience (Years)" name="experience_years">
                <InputNumber min={0} className="!w-full" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="Consultation Fee (₹)" name="consultation_fee">
                <InputNumber min={0} className="!w-full" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item className="!mb-0 mt-2">
            <div className="flex justify-end gap-2">
              <Button onClick={onClose}>Cancel</Button>
              <Button type="primary" htmlType="submit" loading={isPending}>
                Save Profile
              </Button>
            </div>
          </Form.Item>
        </Form>
      </Spin>
    </Modal>
  );
}
