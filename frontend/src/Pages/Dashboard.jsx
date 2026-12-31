import {
  ApartmentOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  MedicineBoxOutlined,
  RightOutlined,
  SafetyCertificateOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons';
import {
  Avatar,
  Badge,
  Button,
  Card,
  Col,
  Descriptions,
  Row,
  Space,
  Table,
  Tag,
  Typography,
} from 'antd';
import { useNavigate } from 'react-router';
import {
  BRANCH_STATUS_MOCK,
  DASHBOARD_KPIS,
  RECENT_ACTIVITY_MOCK,
} from '../data/dashboardMock';

const { Title, Text } = Typography;

const KPI_ICONS = {
  branches: {
    icon: <ApartmentOutlined />,
    bgClass: 'bg-sky-500/15 text-sky-500',
  },
  users: {
    icon: <TeamOutlined />,
    bgClass: 'bg-teal-500/15 text-teal-500',
  },
  patients: {
    icon: <MedicineBoxOutlined />,
    bgClass: 'bg-indigo-500/15 text-indigo-500',
  },
  appointments: {
    icon: <CalendarOutlined />,
    bgClass: 'bg-amber-500/15 text-amber-500',
  },
};

const TREND_COLORS = {
  success: 'green',
  info: 'cyan',
  warning: 'gold',
};

const formatRole = (role) =>
  role
    ? role
        .split('_')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')
    : 'Staff';

export default function Dashboard({ user }) {
  const navigate = useNavigate();

  const branchColumns = [
    {
      title: 'Branch',
      dataIndex: 'name',
      key: 'name',
      render: (name, record) => (
        <div>
          <div className="font-medium leading-snug">{name}</div>
          <Text type="secondary" className="text-xs">
            {record.city}
          </Text>
        </div>
      ),
    },
    {
      title: 'Staff',
      dataIndex: 'staffCount',
      key: 'staffCount',
      width: 80,
      align: 'center',
      render: (count) => <Tag className="!m-0">{count}</Tag>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 130,
      render: (status, record) => (
        <Badge
          status={record.statusColor}
          text={<span className="text-xs font-medium">{status}</span>}
        />
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      {/* Welcome Banner (Live User Session Info) */}
      <section className="hms-hero-banner p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4 min-w-0">
            <Avatar
              size={52}
              icon={<UserOutlined />}
              className="!bg-white/20 !text-white shrink-0 border border-white/25"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <Title level={4} className="!m-0 !text-white truncate">
                  Welcome back, {user?.username || 'User'}
                </Title>
                <Tag className="!m-0 !bg-white/20 !text-white !border-white/30">
                  {formatRole(user?.role)}
                </Tag>
              </div>
              <p className="mt-1 mb-0 text-sm text-white/85">
                Branch Scope:{' '}
                <strong className="text-white">
                  {user?.branch_id ?? 'All Branches (Super Admin)'}
                </strong>
              </p>
            </div>
          </div>

          <Space wrap size="small" className="shrink-0">
            <Button
              ghost
              className="!border-white/50 !text-white hover:!bg-white/15"
              icon={<ApartmentOutlined />}
              onClick={() => navigate('/branches')}
            >
              Manage Branches
            </Button>
            <Button
              className="!bg-white !text-sky-700 !border-0 font-medium hover:!bg-slate-100"
              icon={<TeamOutlined />}
              onClick={() => navigate('/users')}
            >
              Manage Users
            </Button>
          </Space>
        </div>
      </section>

      {/* KPI Summary Cards (Static Mock Data) */}
      <Row gutter={[16, 16]}>
        {DASHBOARD_KPIS.map((kpi) => {
          const iconConfig = KPI_ICONS[kpi.key] || KPI_ICONS.branches;
          return (
            <Col xs={24} sm={12} xl={6} key={kpi.key}>
              <Card className="hms-card-elevated h-full" bordered={false}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Text type="secondary" className="text-xs font-medium uppercase tracking-wide">
                      {kpi.label}
                    </Text>
                    <div className="text-2xl font-bold mt-1 leading-tight">
                      {kpi.value}
                    </div>
                  </div>
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0 ${iconConfig.bgClass}`}
                  >
                    {iconConfig.icon}
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 mt-3 pt-3 border-t border-slate-200/70 dark:border-slate-800">
                  <Text type="secondary" className="text-xs truncate">
                    {kpi.subtitle}
                  </Text>
                  <Tag color={TREND_COLORS[kpi.trendType] || 'default'} className="!m-0 text-[11px]">
                    {kpi.trend}
                  </Tag>
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>

      {/* Account Session Card (Live Data) */}
      <Card
        className="hms-card-elevated"
        bordered={false}
        title={
          <div className="flex items-center gap-2">
            <SafetyCertificateOutlined className="text-sky-500" />
            <span>Active Session Overview</span>
          </div>
        }
        extra={
          <Tag icon={<CheckCircleOutlined />} color="success" className="!m-0">
            Authenticated
          </Tag>
        }
      >
        <Descriptions
          bordered
          size="small"
          column={{ xs: 1, sm: 2, md: 3 }}
        >
          <Descriptions.Item label="Username">
            <Text strong>{user?.username}</Text>
          </Descriptions.Item>
          <Descriptions.Item label="Role">
            <Tag color={user?.role === 'super_admin' ? 'cyan' : 'blue'} className="!m-0">
              {user?.role}
            </Tag>
          </Descriptions.Item>
          <Descriptions.Item label="Branch ID">
            {user?.branch_id ?? 'All Branches (Super Admin)'}
          </Descriptions.Item>
        </Descriptions>
      </Card>

      {/* Quick Overview Section (Static Mock Data) */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card
            className="hms-card-elevated h-full"
            bordered={false}
            title={
              <div className="flex items-center gap-2">
                <ClockCircleOutlined className="text-teal-500" />
                <span>Recent Activity</span>
              </div>
            }
            extra={
              <Text type="secondary" className="text-xs">
                Sample Audit Log
              </Text>
            }
          >
            <div className="flex flex-col divide-y divide-slate-200/70 dark:divide-slate-800">
              {RECENT_ACTIVITY_MOCK.map((item) => (
                <div
                  key={item.id}
                  className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Text strong className="text-sm">
                        {item.title}
                      </Text>
                      <Tag color={item.color} className="!m-0 text-[11px]">
                        {item.tag}
                      </Tag>
                    </div>
                    <Text type="secondary" className="block text-xs mt-0.5">
                      {item.description}
                    </Text>
                  </div>
                  <Text type="secondary" className="text-[11px] whitespace-nowrap shrink-0">
                    {item.time}
                  </Text>
                </div>
              ))}
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={12}>
          <Card
            className="hms-card-elevated h-full"
            bordered={false}
            title={
              <div className="flex items-center gap-2">
                <ApartmentOutlined className="text-sky-500" />
                <span>Branch Status Overview</span>
              </div>
            }
            extra={
              <Button
                type="link"
                size="small"
                className="!px-0"
                onClick={() => navigate('/branches')}
              >
                View All <RightOutlined />
              </Button>
            }
          >
            <div className="hms-table-wrap">
              <Table
                rowKey="id"
                size="small"
                columns={branchColumns}
                dataSource={BRANCH_STATUS_MOCK}
                pagination={false}
              />
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
