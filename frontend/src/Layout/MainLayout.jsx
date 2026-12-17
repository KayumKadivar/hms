import { useState } from 'react';
import {
  ApartmentOutlined,
  DashboardOutlined,
  LogoutOutlined,
  MedicineBoxOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  MoonOutlined,
  SunOutlined,
  UserOutlined,
} from '@ant-design/icons';
import {
  Avatar,
  Button,
  Layout,
  Menu,
  Space,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import { Outlet, useLocation, useNavigate } from 'react-router';

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

export default function MainLayout({ user, isDark, onToggleTheme, onLogout }) {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: '/branches',
      icon: <ApartmentOutlined />,
      label: 'Branches',
    },
    {
      key: '/users',
      icon: <UserOutlined />,
      label: 'Users',
    },
  ];

  return (
    <Layout className="min-h-screen hms-layout">
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={220}
        collapsedWidth={68}
        theme="light"
        className="hms-surface border-r hms-border !sticky top-0 h-screen overflow-y-auto select-none"
      >
        <div
          className={`h-14 flex items-center gap-2.5 border-b hms-border ${
            collapsed ? 'justify-center px-0' : 'justify-start px-4'
          }`}
        >
          <MedicineBoxOutlined className="text-[20px]" />
          {!collapsed && (
            <Text strong className="text-[15px] whitespace-nowrap">
              HMS Portal
            </Text>
          )}
        </div>

        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          className="!border-r-0 !bg-transparent !py-2"
        />
      </Sider>

      <Layout className="hms-layout">
        <Header className="!h-14 !leading-normal hms-surface border-b !px-4 flex items-center justify-between sticky top-0 z-10">
          <Space size="middle" align="center">
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed((prev) => !prev)}
              className="!text-lg !w-9 !h-9"
            />
            <Text strong className="text-base">
              Hospital Management System
            </Text>
          </Space>

          <Space size="middle" align="center">
            <div className="hms-user-pill flex items-center gap-2 px-2.5 py-1 rounded">
              <Avatar
                size={26}
                icon={<UserOutlined />}
                className="!bg-sky-500"
              />
              <Text strong className="text-[13px]">
                {user?.username}
              </Text>
              <Tag color="cyan" className="!mr-0">
                {user?.role}
              </Tag>
            </div>

            <Tooltip
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <Button
                type="text"
                shape="circle"
                icon={isDark ? <SunOutlined /> : <MoonOutlined />}
                onClick={onToggleTheme}
                className="!text-[17px]"
              />
            </Tooltip>

            <Button
              type="primary"
              danger
              icon={<LogoutOutlined />}
              onClick={onLogout}
            >
              Logout
            </Button>
          </Space>
        </Header>

        <Content className="p-4 hms-card ">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
