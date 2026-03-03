import Lottie from 'lottie-react';
import animationData from '../../assets/share.json';
import { Container } from '../ui/container';
import { styles } from './styles';

export function MainInfo() {
  return (
    <section id="main" className={styles.section}>
      <Container>
        <div className={styles.wrapper}>
          <h1 className={styles.title}>
            Система умных оповещений и аналитики{' '}
            <span className={styles.gradientText}>для роста</span> Вашего
            бизнеса
          </h1>

          <p className={styles.description}>
            Оповещения о заказах, остатках на складе, автоответы клиентам и
            многое другое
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
