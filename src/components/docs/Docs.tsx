import { SectionWrapper } from '../section-wrapper';
//import { styles } from './styles';

export function Docs() {
  return (
    <SectionWrapper
      id="docs"
      title="Документация"
      subtitle="Простая и понятная пошаговая инструкция для подключения Telegram-бота и других возможностей"
      children={<div>Documentation</div>}
    />
  );
}
