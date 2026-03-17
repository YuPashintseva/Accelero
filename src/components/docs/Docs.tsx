import { SectionWrapper } from '../section-wrapper';
import { StepInstruction } from '..';
//import { styles } from './styles';

export function Docs() {
  return (
    <SectionWrapper
      id="docs"
      title="Документация"
      subtitle="Простая и понятная пошаговая инструкция для подключения Telegram-бота и других возможностей"
      children={
        <StepInstruction
          steps={[
            {
              title: 'Создайте аккаунт',
              description: 'Введите email и пароль для регистрации.',
            },
            {
              title: 'Подтвердите email',
              description: 'Мы отправим письмо со ссылкой подтверждения.',
            },
            {
              title: 'Добавьте магазин',
              description: 'Подключите Wildberries или Ozon.',
            },
          ]}
        />
      }
    />
  );
}
