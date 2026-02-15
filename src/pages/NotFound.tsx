import Lottie from 'lottie-react';
import errorPage from '../assets/Error404.json';
import { Header } from '../components';

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <Header />
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center">
        <h1 className="mt-4 text-2xl font-semibold text-slate-800">
          Страница не найдена
        </h1>

        <div className="w-full max-w-[520px]">
          <Lottie animationData={errorPage} loop autoplay />
        </div>
      </div>
    </div>
  );
}
