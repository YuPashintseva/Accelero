import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { ConfigProvider } from 'antd';
import { router } from './app/router';
import { isDemoMode } from './shared/demo/config';
import { CLIENT_ID } from './globals';
import './shared/i18n';
import 'antd/dist/reset.css';
import './index.scss';

const app = (
  <React.StrictMode>
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#4f46e5',
          borderRadius: 12,
          colorBgLayout: '#f8fafc',
          colorBgContainer: '#ffffff',
          colorTextBase: '#0f172a',
          colorTextSecondary: '#64748b',
          fontSize: 14,
          lineHeight: 1.5,
          fontFamily:
            "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif",
        },
        components: {
          Button: {
            controlHeightLG: 44,
            controlHeight: 40,
          },
          Input: {
            controlHeightLG: 44,
            controlHeight: 40,
          },
          Card: {
            borderRadiusLG: 16,
            paddingLG: 24,
          },
          Table: {
            headerBg: '#f8fafc',
            headerColor: '#334155',
            borderColor: '#e5e7eb',
          },
          Tabs: {
            titleFontSize: 14,
          },
        },
      }}
    >
      <RouterProvider router={router} />
    </ConfigProvider>
  </React.StrictMode>
);

ReactDOM.createRoot(document.getElementById('root')!).render(
  isDemoMode ? (
    app
  ) : (
    <GoogleOAuthProvider clientId={CLIENT_ID}>{app}</GoogleOAuthProvider>
  ),
);
