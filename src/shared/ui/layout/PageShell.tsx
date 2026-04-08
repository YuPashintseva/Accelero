import type { ReactNode } from 'react';
import { Layout } from 'antd';
import { Header } from '../../../components/header/Header';
import { Container } from '../../../components/ui/container';
import styles from './PageShell.module.scss';

type Props = {
  children: ReactNode;
};

export function PageShell({ children }: Props) {
  return (
    <Layout className={styles.layout}>
      <Layout.Content className="app-page">
        <Header />
        <Container>{children}</Container>
      </Layout.Content>
    </Layout>
  );
}
