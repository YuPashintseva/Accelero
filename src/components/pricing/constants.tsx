export type Plan = {
  name: string;
  price: number;
  currency: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: 'Стартовый',
    price: 4500,
    currency: ' тенге',
    period: '/месяц',
    description:
      'Идеальный план, если Вы только начинаете работать с нашим продуктом',
    features: [
      'Автоответы на отзывы клиентов',
      'Уведомление в Telegram о статусах заказов',
      'Подключение до 3 номеров телефона',
      'Оперативная и дружелюбная поддержка',
    ],
    cta: 'Начните уже сегодня',
    featured: false,
  },
  {
    name: 'Турбо',
    price: 9900,
    currency: ' тенге',
    period: '/месяц',
    description: 'План, который поможет расти Вашему бизнесу',
    features: [
      'Приоритетная поддержка',
      'Подключение до 10 номеров телефона',
      'Простая и понятная аналитика',
      'Советы по пополнению товаров на складе',
    ],
    cta: 'Начните уже сегодня',
  },
];
