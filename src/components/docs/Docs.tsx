import { SectionWrapper } from '../section-wrapper';
import { StepInstruction } from '..';
import { useTranslation } from 'react-i18next';
//import { styles } from './styles';

export function Docs() {
  const { t } = useTranslation('common');

  return (
    <SectionWrapper
      id="docs"
      title={t('docs.title')}
      subtitle={t('docs.subtitle')}
      children={
        <StepInstruction
          steps={[
            {
              title: t('docs.steps.createAccount.title'),
              description: t('docs.steps.createAccount.description'),
            },
            {
              title: t('docs.steps.confirmEmail.title'),
              description: t('docs.steps.confirmEmail.description'),
            },
            {
              title: t('docs.steps.addStore.title'),
              description: t('docs.steps.addStore.description'),
            },
          ]}
        />
      }
    />
  );
}
