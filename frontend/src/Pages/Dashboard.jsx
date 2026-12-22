import { Card, Descriptions, Tag, Typography } from 'antd';

const { Title } = Typography;

export default function Dashboard({ user }) {
  return (
    <Card>
      <Title level={3} className="!mt-0">
        Dashboard
      </Title>
      <Descriptions bordered column={1} size="middle">
        <Descriptions.Item label="Username">{user?.username}</Descriptions.Item>
        <Descriptions.Item label="Role">
          <Tag color="blue">{user?.role}</Tag>
        </Descriptions.Item>
        <Descriptions.Item label="Branch ID">
          {user?.branch_id ?? 'All Branches (Super Admin)'}
        </Descriptions.Item>
      </Descriptions>
    </Card>
  );
}
