import { SectionWrapper } from '../section-wrapper';
import { useTranslation } from 'react-i18next';
//import { styles } from './styles';

export function Features() {
  const { t } = useTranslation('common');

  return (
    <SectionWrapper
      id="features"
      title={t('features.title')}
      subtitle={t('features.subtitle')}
      children={<div>{t('features.placeholder')}</div>}
    />
  );
}
