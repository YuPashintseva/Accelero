import { useTranslation } from 'react-i18next';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { cn } from '../../shared/lib/cn';
import { Header } from '../../components';
import { styles } from './styles';
import { styles as commonStyles } from '../styles';

type TabKey = 'alerts'; // | 'security' | 'subscription';

const tabs: Array<{
  key: TabKey;
  titleKey: string;
  subtitleKey: string;
}> = [
  {
    key: 'alerts',
    titleKey: 'settings.tabs.profile.title',
    subtitleKey: 'settings.tabs.profile.subtitle',
  },
];

export function ShopSettingsPage() {
  const { t } = useTranslation('common');
  const [activeTab, setActiveTab] = useState<TabKey>('alerts');
  const { id } = useParams<{ id: string }>();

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
              {id ? <> (Shop ID: {id})</> : null}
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

          {/*<div className={styles.content}>
            {activeTab === 'profile' && <ProfileTab />}
            {activeTab === 'security' && <SecurityTab />}
            {activeTab === 'subscription' && <SubscriptionTab />}
          </div>*/}
        </section>
      </div>
    </div>
  );
}
