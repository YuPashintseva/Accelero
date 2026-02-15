import Lottie from 'lottie-react';
import errorPage from '../../assets/Error404.json';
import { Header } from '../../components';
import { styles } from './styles';

export function NotFoundPage() {
  return (
    <div className={styles.page}>
      <Header />

      <div className={styles.contentWrapper}>
        <h1 className={styles.title}>Страница не найдена</h1>

        <div className={styles.animationWrapper}>
          <Lottie animationData={errorPage} loop autoplay />
        </div>
      </div>
    </div>
  );
}
