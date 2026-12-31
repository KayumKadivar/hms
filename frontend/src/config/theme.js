import { theme } from 'antd';

export const getAntdTheme = (isDark) => ({
  algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
  token: {
    colorPrimary: isDark ? '#38bdf8' : '#0284c7',
    colorInfo: isDark ? '#38bdf8' : '#0284c7',
    colorSuccess: '#10b981',
    colorWarning: '#f59e0b',
    colorError: '#ef4444',
    borderRadius: 8,
    borderRadiusLG: 12,
    borderRadiusSM: 6,
    colorBgLayout: isDark ? '#0b1120' : '#f8fafc',
    colorBgContainer: isDark ? '#111827' : '#ffffff',
    colorBgElevated: isDark ? '#1e293b' : '#ffffff',
    colorBorder: isDark ? '#1e293b' : '#e2e8f0',
    colorBorderSecondary: isDark ? '#1e293b' : '#e2e8f0',
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
  },
  components: {
    Button: {
      primaryShadow: 'none',
      defaultShadow: 'none',
      dangerShadow: 'none',
      controlHeight: 36,
    },
    Card: {
      borderRadiusLG: 8,
      paddingLG: 20,
    },
    Form: {
      itemMarginBottom: 14,
      verticalLabelPadding: '0 0 4px',
    },
    Input: {
      controlHeight: 38,
      borderRadius: 8,
    },
    Select: {
      controlHeight: 38,
       borderRadius: 8,
    },
    Menu: {
      itemBg: 'transparent',
      itemSelectedBg: isDark ? 'rgba(56, 189, 248, 0.14)' : '#e0f2fe',
      itemSelectedColor: isDark ? '#38bdf8' : '#0369a1',
      itemHoverBg: isDark ? 'rgba(148, 163, 184, 0.08)' : '#f1f5f9',
      itemColor: isDark ? '#cbd5e1' : '#334155',
      itemBorderRadius: 8,
      itemMarginInline: 10,
      itemHeight: 42,
    },
    Table: {
      cellPaddingBlockSM: 10,
      cellPaddingInlineSM: 14,
      headerBg: isDark ? '#162032' : '#f8fafc',
      headerColor: isDark ? '#cbd5e1' : '#475569',
      rowHoverBg: isDark ? 'rgba(30, 41, 59, 0.65)' : '#f8fafc',
      borderColor: isDark ? '#1e293b' : '#e2e8f0',
    },
    Modal: {
      borderRadiusLG: 12,
    },
  },
});
