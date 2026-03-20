import Lottie from 'lottie-react';
import errorPage from '../../assets/Error404.json';
import { useTranslation } from 'react-i18next';
import { Header } from '../../components';
import { styles } from './styles';

export function NotFoundPage() {
  const { t } = useTranslation('common');

  return (
    <div className={styles.page}>
      <Header />

      <div className={styles.contentWrapper}>
        <h1 className={styles.title}>{t('notFound.title')}</h1>

        <div className={styles.animationWrapper}>
          <Lottie animationData={errorPage} loop autoplay />
        </div>
      </div>
    </div>
  );
}
