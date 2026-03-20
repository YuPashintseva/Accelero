import Lottie from 'lottie-react';
import animationData from '../../assets/share.json';
import { useTranslation } from 'react-i18next';
import { Container } from '../ui/container';
import { styles } from './styles';

export function MainInfo() {
  const { t } = useTranslation('common');

  return (
    <section id="main" className={styles.section}>
      <Container>
        <div className={styles.wrapper}>
          <h1 className={styles.title}>
            {t('mainInfo.title.before')}{' '}
            <span className={styles.gradientText}>
              {t('mainInfo.title.highlight')}
            </span>{' '}
            {t('mainInfo.title.after')}
          </h1>

          <p className={styles.description}>
            {t('mainInfo.description')}
          </p>

          <div className="flex flex-col items-center">
            <div className={styles.animationWrapper}>
              <Lottie animationData={animationData} loop autoplay />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
