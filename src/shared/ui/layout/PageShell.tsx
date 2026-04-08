import type { ReactNode } from 'react';
import { Layout } from 'antd';
import { Header } from '../../../components/header/Header';
import { Container } from '../../../components/ui/container';

type Props = {
  children: ReactNode;
};

export function PageShell({ children }: Props) {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header />
      <Layout.Content className="app-page">
        <Container>{children}</Container>
      </Layout.Content>
    </Layout>
  );
}

