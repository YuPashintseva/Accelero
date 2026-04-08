import { Steps } from 'antd';

type Step = {
  title: string;
  description?: string;
};

type Props = {
  steps: Step[];
};

export function StepInstruction({ steps }: Props) {
  return (
    <Steps
      direction="vertical"
      size="small"
      items={steps.map((s) => ({
        title: s.title,
        description: s.description,
      }))}
    />
  );
}
