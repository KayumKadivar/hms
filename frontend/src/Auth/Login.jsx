import { startTransition, useActionState } from 'react';
import { LockOutlined, MedicineBoxOutlined, UserOutlined } from '@ant-design/icons';
import { Alert, Button, Card, Form, Input, Typography } from 'antd';

const { Title, Text } = Typography;

export default function Login({ onLoginSuccess }) {
  const [form] = Form.useForm();

  const [state, submitAction, isPending] = useActionState(
    async (_prevState, values) => {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            username: values.username.trim(),
            password: values.password,
          }),
        });

        const data = await res.json();
        if (!res.ok) {
          return { error: data.message || 'Login failed. Please try again.' };
        }

        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        onLoginSuccess?.(data.user);
        return { error: '' };
      } catch {
        return { error: 'Unable to connect to server.' };
      }
    },
    { error: '' }
  );

  return (
    <div className="min-h-screen hms-layout flex items-center justify-center px-4 py-8">
      <Card className="w-full max-w-md hms-card-elevated" bordered={false}>
        <div className="mb-6 text-center">
          <div className="hms-brand-badge w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
            <MedicineBoxOutlined className="text-2xl" />
          </div>
          <Title level={3} className="!mb-1">
            HMS Portal
          </Title>
          <Text type="secondary" className="text-sm">
            Sign in with your username and password
          </Text>
        </div>

        {state.error && (
          <Alert
            message={state.error}
            type="error"
            showIcon
            className="mb-4"
          />
        )}

        <Form
          form={form}
          layout="vertical"
          onFinish={(values) => startTransition(() => submitAction(values))}
          autoComplete="on"
        >
          <Form.Item
            label="Username"
            name="username"
            rules={[{ required: true, message: 'Please enter your username' }]}
          >
            <Input
              size="large"
              prefix={<UserOutlined className="text-slate-400" />}
              placeholder="Enter your username"
              autoComplete="username"
            />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: 'Please enter your password' }]}
          >
            <Input.Password
              size="large"
              prefix={<LockOutlined className="text-slate-400" />}
              placeholder="Enter your password"
              autoComplete="current-password"
            />
          </Form.Item>

          <Form.Item className="!mb-0 pt-2">
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={isPending}
            >
              Login
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
