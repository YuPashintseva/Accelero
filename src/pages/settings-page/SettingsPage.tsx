import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { cn } from '../../shared/lib/cn';
import { Header } from '../../components';
import { styles } from './styles';
import { styles as commonStyles } from '../styles';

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
    <div className={styles.page}>
      <Header />
      <div className={styles.container}>
        <div className={commonStyles.pageHeader.wrapper}>
          <div className={commonStyles.pageHeader.inner}>
            <h1 className={commonStyles.pageHeader.title}>
              {t('settings.page.title')}
            </h1>

            <p className={commonStyles.pageHeader.description}>
              {t('settings.page.subtitle')}
            </p>
          </div>
        </div>

        <section className={styles.panel}>
          <div className={styles.tabsRow}>
            {tabs.map((tab, index) => {
              const isActive = activeTab === tab.key;

              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    styles.tabButton,
                    isActive && styles.tabButtonActive,
                    index === 0 && styles.tabButtonFirst,
                    index === tabs.length - 1 && styles.tabButtonLast
                  )}
                >
                  <span
                    className={cn(
                      styles.tabTitle,
                      isActive && styles.tabTitleActive
                    )}
                  >
                    {t(tab.titleKey)}
                  </span>

                  <span className={styles.tabSubtitle}>
                    {t(tab.subtitleKey)}
                  </span>

                  {isActive && <span className={styles.tabUnderline} />}
                </button>
              );
            })}
          </div>

          <div className={styles.content}>
            {activeTab === 'profile' && <ProfileTab />}
            {activeTab === 'security' && <SecurityTab />}
            {activeTab === 'subscription' && <SubscriptionTab />}
          </div>
        </section>
      </div>
    </div>
  );
}

function ProfileTab() {
  const { t } = useTranslation('common');
  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>{t('settings.profile.title')}</h2>
        <p className={styles.sectionText}>
          {t('settings.profile.subtitle')}
        </p>
      </div>

      <div className={styles.cards}>
        <div className={styles.card}>
          <div className={styles.cardTopRow}>
            <div>
              <p className={styles.cardLabel}>
                {t('settings.profile.accountSummary.label')}
              </p>
              <h3 className={styles.cardName}>Yuliya Russinova</h3>
              <p className={styles.cardEmail}>juliyapashintseva@gmail.com</p>
              <p className={styles.cardMeta}>
                {t('settings.profile.createdOn', { date: 'Feb 7, 2026' })}
              </p>
            </div>

            <div className={styles.badge}>
              <span className={styles.badgeDot} />
              {t('settings.subscription.freePlanName')}
            </div>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.infoRow}>
            <div>
              <p className={styles.cardLabel}>
                {t('settings.profile.displayName.label')}
              </p>
              <p className={styles.infoTitle}>
                {t('settings.profile.displayName.value')}
              </p>
              <p className={styles.infoValue}>Yuliya Russinova</p>
              <p className={styles.infoHint}>
                {t('settings.profile.displayName.hint')}
              </p>
            </div>

            <button type="button" className={styles.linkButton}>
              {t('settings.actions.edit')}
            </button>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.infoRow}>
            <div>
              <p className={styles.cardLabel}>
                {t('settings.profile.email.label')}
              </p>
              <p className={styles.infoTitle}>
                {t('settings.profile.email.value')}
              </p>
              <p className={styles.infoValue}>juliyapashintseva@gmail.com</p>
              <p className={styles.infoHint}>
                {t('settings.profile.email.hint')}
              </p>
            </div>

            <button type="button" className={styles.linkButton}>
              {t('settings.actions.change')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SecurityTab() {
  const { t } = useTranslation('common');
  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>{t('settings.security.title')}</h2>
        <p className={styles.sectionText}>
          {t('settings.security.subtitle')}
        </p>
      </div>

      <div className={styles.cards}>
        <div className={styles.card}>
          <div className={styles.infoRow}>
            <div>
              <p className={styles.cardLabel}>
                {t('settings.security.password.label')}
              </p>
              <p className={styles.infoTitle}>
                {t('settings.security.password.value')}
              </p>
              <p className={styles.infoHint}>
                {t('settings.security.password.hint', { days: 30 })}
              </p>
            </div>

            <button type="button" className={styles.linkButton}>
              {t('settings.actions.update')}
            </button>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.infoRow}>
            <div>
              <p className={styles.cardLabel}>
                {t('settings.security.sessions.label')}
              </p>
              <p className={styles.infoTitle}>
                {t('settings.security.sessions.value')}
              </p>
              <p className={styles.infoHint}>
                {t('settings.security.sessions.hint')}
              </p>
            </div>

            <button type="button" className={styles.linkButton}>
              {t('settings.actions.manage')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SubscriptionTab() {
  const { t } = useTranslation('common');
  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>
          {t('settings.subscription.title')}
        </h2>
        <p className={styles.sectionText}>
          {t('settings.subscription.subtitle')}
        </p>
      </div>

      <div className={styles.cards}>
        <div className={styles.card}>
          <div className={styles.cardTopRow}>
            <div>
              <p className={styles.cardLabel}>
                {t('settings.subscription.currentPlan.label')}
              </p>
              <h3 className={styles.cardName}>
                {t('settings.subscription.freePlanName')}
              </h3>
              <p className={styles.infoHint}>
                {t('settings.subscription.currentPlan.hint')}
              </p>
            </div>

            <button type="button" className={styles.primaryButton}>
              {t('settings.actions.upgrade')}
            </button>
          </div>
        </div>

        <div className={styles.card}>
          <div className={styles.infoRow}>
            <div>
              <p className={styles.cardLabel}>
                {t('settings.subscription.billing.label')}
              </p>
              <p className={styles.infoTitle}>
                {t('settings.subscription.billing.value')}
              </p>
              <p className={styles.infoHint}>
                {t('settings.subscription.billing.hint')}
              </p>
            </div>

            <button type="button" className={styles.linkButton}>
              {t('settings.actions.view')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
