type Step = {
  title: string;
  description?: string;
};

type Props = {
  steps: Step[];
};

export function StepInstruction({ steps }: Props) {
  return (
    <div className="space-y-6">
      {steps.map((step, index) => (
        <div key={index} className="flex items-start gap-4">
          {/* circle with step number */}
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white text-sm font-semibold">
            {index + 1}
          </div>

          {/* text */}
          <div>
            <p className="font-semibold text-slate-900">{step.title}</p>

            {step.description && (
              <p className="text-sm text-slate-500 mt-1">{step.description}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
