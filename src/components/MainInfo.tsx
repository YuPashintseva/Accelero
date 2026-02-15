import Lottie from 'lottie-react';
import animationData from '../assets/share.json';
import { Container } from './ui/container';

const styles = {
  section: 'py-16 md:py-24',
  wrapper: 'flex flex-col items-center text-center',
  title:
    'mt-4 max-w-4xl text-4xl md:text-6xl font-extrabold leading-tight text-slate-900',
  gradientText:
    'bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent',
  description: 'mt-6 max-w-xl text-lg text-slate-600',
  badge:
    'mb-3 text-sm font-semibold md:text-base bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent',
  animationWrapper: 'mt-8 w-full max-w-[520px]',
};

export function MainInfo() {
  return (
    <section className={styles.section}>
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

          <div className="mt-10 flex flex-col items-center">
            <div className={styles.animationWrapper}>
              <Lottie animationData={animationData} loop autoplay />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
