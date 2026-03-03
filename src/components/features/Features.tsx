import { SectionWrapper } from '../section-wrapper';
//import { styles } from './styles';

export function Features() {
  return (
    <SectionWrapper
      id="features"
      title="Возможности"
      subtitle="Функции, которые позволят быстро и гибко управлять Вашим бизнесом"
      children={<div>Some features will be here</div>}
    />
  );
}
