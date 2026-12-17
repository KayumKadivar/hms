import { theme } from 'antd';

export const getAntdTheme = (isDark) => ({
  algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
  token: {
    colorPrimary: '#0ea5e9',
    borderRadius: 2,
    borderRadiusLG: 6,
    borderRadiusSM: 4,
    colorBgLayout: isDark ? '#0b1120' : '#f1f5f9',
    colorBgContainer: isDark ? '#111827' : '#ffffff',
    colorBgElevated: isDark ? '#1f2937' : '#ffffff',
  },
  components: {
    Button: {
      primaryShadow: 'none',
      defaultShadow: 'none',
      dangerShadow: 'none',
    },
    Form: {
      itemMarginBottom: 12,
      verticalLabelPadding: '0 0 4px',
    },
    Table: {
      cellPaddingBlockSM: 8,
      cellPaddingInlineSM: 12,
      headerBg: isDark ? '#1e293b' : '#f8fafc',
      rowHoverBg: isDark ? '#1e293b' : '#f1f5f9',
    },
  },
});
