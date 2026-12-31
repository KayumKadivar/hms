import { useEffect, useState } from 'react';
import { MoonOutlined, SunOutlined } from '@ant-design/icons';
import { App as AntdApp, Button, ConfigProvider, Tooltip } from 'antd';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { getAntdTheme } from './config/theme';
import Login from './Auth/Login';
import ProtectedRoute from './Components/ProtectedRoute';
import MainLayout from './Layout/MainLayout';
import Branch from './Pages/Branch';
import Dashboard from './Pages/Dashboard';
import User from './Pages/User';
import Patients from './Pages/Patients';

const App = () => {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  const toggleTheme = () => setIsDark((prev) => !prev);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <ConfigProvider theme={getAntdTheme(isDark)}>
      <AntdApp>
        <BrowserRouter>
        <Routes>
          <Route
            path="/login"
            element={
              user ? (
                <Navigate to="/" replace />
              ) : (
                <div className="relative min-h-screen hms-layout">
                  <div className="fixed top-4 right-4 z-50">
                    <Tooltip
                      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                    >
                      <Button
                        shape="circle"
                        aria-label="Toggle theme"
                        icon={isDark ? <SunOutlined /> : <MoonOutlined />}
                        onClick={toggleTheme}
                      />
                    </Tooltip>
                  </div>
                  <Login onLoginSuccess={setUser} />
                </div>
              )
            }
          />

          <Route element={<ProtectedRoute user={user} />}>
            <Route
              element={
                <MainLayout
                  user={user}
                  isDark={isDark}
                  onToggleTheme={toggleTheme}
                  onLogout={handleLogout}
                />
              }
            >
              <Route path="/" element={<Dashboard user={user} />} />
              <Route path="/branches" element={<Branch user={user} />} />
              <Route path="/users" element={<User user={user} />} />
              <Route path="/patients" element={<Patients user={user} />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </BrowserRouter>
      </AntdApp>
    </ConfigProvider>
  );
};

export default App;
