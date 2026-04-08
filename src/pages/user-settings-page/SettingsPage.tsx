import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { Button, Card, Descriptions, Space, Tabs, Tag, Typography } from 'antd';
import { PageShell } from '../../shared/ui/layout/PageShell';
import { PageHeader } from '../../shared/ui/layout/PageHeader';

type TabKey = 'profile' | 'security' | 'subscription';

const tabs: Array<{
  key: TabKey;
  titleKey: string;
  subtitleKey: string;
}> = [
  {
    key: 'profile',
    titleKey: 'settings.tabs.profile.title',
    subtitleKey: 'settings.tabs.profile.subtitle',
  },
  {
    key: 'security',
    titleKey: 'settings.tabs.security.title',
    subtitleKey: 'settings.tabs.security.subtitle',
  },
  {
    key: 'subscription',
    titleKey: 'settings.tabs.subscription.title',
    subtitleKey: 'settings.tabs.subscription.subtitle',
  },
];

export function SettingsPage() {
  const { t } = useTranslation('common');
  const [activeTab, setActiveTab] = useState<TabKey>('profile');

  return (
    <PageShell>
      <PageHeader title={t('settings.page.title')} subtitle={t('settings.page.subtitle')} />

      <Card>
        <Tabs
          activeKey={activeTab}
          onChange={(k) => setActiveTab(k as TabKey)}
          items={tabs.map((tab) => ({
            key: tab.key,
            label: (
              <div>
                <div style={{ fontWeight: 600 }}>{t(tab.titleKey)}</div>
                <div style={{ fontSize: 12, color: '#64748b' }}>{t(tab.subtitleKey)}</div>
              </div>
            ),
            children:
              tab.key === 'profile' ? (
                <ProfileTab />
              ) : tab.key === 'security' ? (
                <SecurityTab />
              ) : (
                <SubscriptionTab />
              ),
          }))}
        />
      </Card>
    </PageShell>
  );
}

function ProfileTab() {
  const { t } = useTranslation('common');
  return (
    <div>
      <Typography.Title level={4} style={{ marginTop: 0 }}>
        {t('settings.profile.title')}
      </Typography.Title>
      <Typography.Paragraph type="secondary">
        {t('settings.profile.subtitle')}
      </Typography.Paragraph>

      <Space direction="vertical" size={12} style={{ width: '100%' }}>
        <Card>
          <Space align="start" style={{ width: '100%', justifyContent: 'space-between' }}>
            <div>
              <Typography.Text type="secondary" style={{ textTransform: 'uppercase' }}>
                {t('settings.profile.accountSummary.label')}
              </Typography.Text>
              <Typography.Title level={3} style={{ margin: '8px 0 0' }}>
                Yuliya Russinova
              </Typography.Title>
              <Typography.Text>juliyapashintseva@gmail.com</Typography.Text>
              <div style={{ marginTop: 8 }}>
                <Typography.Text type="secondary">
                  {t('settings.profile.createdOn', { date: 'Feb 7, 2026' })}
                </Typography.Text>
              </div>
            </div>
            <Tag color="green">{t('settings.subscription.freePlanName')}</Tag>
          </Space>
        </Card>

        <Card
          title={t('settings.profile.displayName.label')}
          extra={<Button type="link">{t('settings.actions.edit')}</Button>}
        >
          <Descriptions column={1} size="small">
            <Descriptions.Item label={t('settings.profile.displayName.value')}>
              Yuliya Russinova
            </Descriptions.Item>
          </Descriptions>
          <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
            {t('settings.profile.displayName.hint')}
          </Typography.Paragraph>
        </Card>

        <Card
          title={t('settings.profile.email.label')}
          extra={<Button type="link">{t('settings.actions.change')}</Button>}
        >
          <Descriptions column={1} size="small">
            <Descriptions.Item label={t('settings.profile.email.value')}>
              juliyapashintseva@gmail.com
            </Descriptions.Item>
          </Descriptions>
          <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
            {t('settings.profile.email.hint')}
          </Typography.Paragraph>
        </Card>
      </Space>
    </div>
  );
}

function SecurityTab() {
  const { t } = useTranslation('common');
  return (
    <div>
      <Typography.Title level={4} style={{ marginTop: 0 }}>
        {t('settings.security.title')}
      </Typography.Title>
      <Typography.Paragraph type="secondary">
        {t('settings.security.subtitle')}
      </Typography.Paragraph>

      <Space direction="vertical" size={12} style={{ width: '100%' }}>
        <Card
          title={t('settings.security.password.label')}
          extra={<Button type="link">{t('settings.actions.update')}</Button>}
        >
          <Typography.Text>{t('settings.security.password.value')}</Typography.Text>
          <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
            {t('settings.security.password.hint', { days: 30 })}
          </Typography.Paragraph>
        </Card>

        <Card
          title={t('settings.security.sessions.label')}
          extra={<Button type="link">{t('settings.actions.manage')}</Button>}
        >
          <Typography.Text>{t('settings.security.sessions.value')}</Typography.Text>
          <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
            {t('settings.security.sessions.hint')}
          </Typography.Paragraph>
        </Card>
      </Space>
    </div>
  );
}

function SubscriptionTab() {
  const { t } = useTranslation('common');
  return (
    <div>
      <Typography.Title level={4} style={{ marginTop: 0 }}>
        {t('settings.subscription.title')}
      </Typography.Title>
      <Typography.Paragraph type="secondary">
        {t('settings.subscription.subtitle')}
      </Typography.Paragraph>

      <Space direction="vertical" size={12} style={{ width: '100%' }}>
        <Card
          title={t('settings.subscription.currentPlan.label')}
          extra={<Button type="primary">{t('settings.actions.upgrade')}</Button>}
        >
          <Typography.Title level={3} style={{ marginTop: 0 }}>
            {t('settings.subscription.freePlanName')}
          </Typography.Title>
          <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
            {t('settings.subscription.currentPlan.hint')}
          </Typography.Paragraph>
        </Card>

        <Card
          title={t('settings.subscription.billing.label')}
          extra={<Button type="link">{t('settings.actions.view')}</Button>}
        >
          <Typography.Text>{t('settings.subscription.billing.value')}</Typography.Text>
          <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
            {t('settings.subscription.billing.hint')}
          </Typography.Paragraph>
        </Card>
      </Space>
    </div>
  );
}
