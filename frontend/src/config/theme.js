import { theme } from 'antd';

export const getAntdTheme = (isDark) => ({
  algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
  token: {
    colorPrimary: '#1677ff',
    borderRadius: 2,
    borderRadiusLG: 6,
    borderRadiusSM: 4,
    colorBgLayout: isDark ? '#0a0a0a' : '#f5f5f5',
    colorBgContainer: isDark ? '#141414' : '#ffffff',
    colorBgElevated: isDark ? '#1f1f1f' : '#ffffff',
    colorBorder: isDark ? '#303030' : '#d9d9d9',
    colorBorderSecondary: isDark ? '#2a2a2a' : '#e5e5e5',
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
    Menu: {
      itemBg: 'transparent',
      itemSelectedBg: isDark ? '#262626' : '#f0f0f0',
      itemSelectedColor: isDark ? '#ffffff' : '#141414',
      itemHoverBg: isDark ? '#1f1f1f' : '#f5f5f5',
      itemBorderRadius: 6,
      itemMarginInline: 8,
      itemHeight: 40,
    },
    Table: {
      cellPaddingBlockSM: 8,
      cellPaddingInlineSM: 12,
      headerBg: isDark ? '#1d1d1d' : '#fafafa',
      rowHoverBg: isDark ? '#1f1f1f' : '#f5f5f5',
      borderColor: isDark ? '#2a2a2a' : '#e5e5e5',
    },
  },
});
