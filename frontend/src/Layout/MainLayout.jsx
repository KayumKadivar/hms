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
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons';
import {
  Avatar,
  Breadcrumb,
  Button,
  Drawer,
  Grid,
  Layout,
  Menu,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import { Outlet, useLocation, useNavigate } from 'react-router';

const { Header, Sider, Content } = Layout;
const { Text } = Typography;
const { useBreakpoint } = Grid;

const ROUTE_META = {
  '/': { title: 'Dashboard', section: 'Overview' },
  '/branches': { title: 'Branches', section: 'Administration' },
  '/users': { title: 'Users & Staff', section: 'Administration' },
  '/patients': {title: 'Patients', section: 'Administration'},
};

const formatRole = (role) =>
  role
    ? role
        .split('_')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')
    : 'Staff';

export default function MainLayout({ user, isDark, onToggleTheme, onLogout }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const screens = useBreakpoint();

  // Treat >= lg (992px) as desktop persistent sidebar; narrower viewports use a slide-over drawer
  const isDesktop = screens.lg !== false;
  const pageMeta = ROUTE_META[location.pathname] || {
    title: 'Hospital Management System',
    section: 'Portal',
  };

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
      icon: <TeamOutlined />,
      label: 'Users',
    },
    {
      key: '/patients',
      icon: <UserOutlined />,
      label: 'Patients',
    },
  ];

  const handleMenuClick = ({ key }) => {
    navigate(key);
    if (!isDesktop) {
      setMobileOpen(false);
    }
  };

  const handleSidebarToggle = () => {
    if (isDesktop) {
      setCollapsed((prev) => !prev);
    } else {
      setMobileOpen((prev) => !prev);
    }
  };

  const renderBrand = (isCompact = false) => (
    <div
      className={`h-16 flex items-center gap-3 hms-border-b shrink-0 ${
        isCompact ? 'justify-center px-0' : 'justify-start px-4'
      }`}
    >
      <div className="hms-brand-badge w-9 h-9 rounded-lg flex items-center justify-center shrink-0">
        <MedicineBoxOutlined className="text-lg" />
      </div>
      {!isCompact && (
        <div className="min-w-0 leading-tight">
          <Text strong className="block text-[15px] whitespace-nowrap truncate">
            HMS Portal
          </Text>
          <Text type="secondary" className="block text-[11px] whitespace-nowrap">
            Healthcare Admin
          </Text>
        </div>
      )}
    </div>
  );

  const renderNavMenu = (isCompact = false) => (
    <div className="py-3">
      {!isCompact && (
        <div className="px-5 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Navigation
        </div>
      )}
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={handleMenuClick}
        className="!border-r-0 !bg-transparent"
      />
    </div>
  );

  return (
    <Layout className="min-h-screen hms-layout">
      {isDesktop ? (
        <Sider
          trigger={null}
          collapsible
          collapsed={collapsed}
          width={236}
          collapsedWidth={72}
          theme={isDark ? 'dark' : 'light'}
          className="hms-surface hms-border-r !sticky top-0 h-screen overflow-y-auto select-none shrink-0"
        >
          {renderBrand(collapsed)}
          {renderNavMenu(collapsed)}
        </Sider>
      ) : (
        <Drawer
          placement="left"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          width={248}
          closable={false}
          styles={{ body: { padding: 0 } }}
          className="hms-surface"
        >
          {renderBrand(false)}
          {renderNavMenu(false)}
        </Drawer>
      )}

      <Layout className="hms-layout min-w-0 flex-1">
        <Header className="!h-16 !leading-normal hms-surface hms-border-b !px-4 md:!px-6 flex items-center justify-between gap-3 sticky top-0 z-20 min-w-0">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <Button
              type="text"
              aria-label="Toggle navigation"
              icon={
                isDesktop ? (
                  collapsed ? (
                    <MenuUnfoldOutlined />
                  ) : (
                    <MenuFoldOutlined />
                  )
                ) : (
                  <MenuUnfoldOutlined />
                )
              }
              onClick={handleSidebarToggle}
              className="!text-lg !w-9 !h-9 shrink-0 flex items-center justify-center"
            />

            <div className="min-w-0 flex flex-col justify-center">
              <div className="hidden sm:block leading-none mb-0.5">
                <Breadcrumb
                  className="text-xs whitespace-nowrap"
                  items={[
                    { title: 'HMS' },
                    { title: pageMeta.section },
                    { title: pageMeta.title },
                  ]}
                />
              </div>
              <Text
                strong
                className="text-sm sm:text-base whitespace-nowrap truncate leading-tight"
              >
                {pageMeta.title}
              </Text>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="hms-user-pill flex items-center gap-2 px-2 sm:px-3 py-1 rounded-lg max-w-[240px] sm:max-w-none">
              <Avatar
                size={26}
                icon={<UserOutlined />}
                className="!bg-sky-600 shrink-0"
              />
              <Text
                strong
                className="text-[13px] whitespace-nowrap truncate max-w-[90px] sm:max-w-[150px]"
              >
                {user?.username || 'User'}
              </Text>
              <Tag
                color={user?.role === 'super_admin' ? 'cyan' : 'blue'}
                className="!mr-0 hidden md:inline-flex whitespace-nowrap"
              >
                {formatRole(user?.role)}
              </Tag>
            </div>

            <Tooltip
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <Button
                type="text"
                shape="circle"
                aria-label="Toggle theme"
                icon={isDark ? <SunOutlined /> : <MoonOutlined />}
                onClick={onToggleTheme}
                className="!text-[17px] shrink-0"
              />
            </Tooltip>

            <Tooltip title="Logout">
              <Button
                type="primary"
                danger
                icon={<LogoutOutlined />}
                onClick={onLogout}
                className="shrink-0 whitespace-nowrap"
              >
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </Tooltip>
          </div>
        </Header>

        <Content className="p-4 md:p-6 min-w-0">
          <div className="mx-auto w-full min-w-0">
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
