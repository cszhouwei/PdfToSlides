import { Loader2, CheckCircle2, FileText, Brain, Presentation } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';

interface ProcessingStatusProps {
  status: 'uploading' | 'processing' | 'completed' | 'failed';
  filename?: string;
}

export function ProcessingStatus({ status, filename }: ProcessingStatusProps) {
  const { language } = useLanguage();
  const t = useTranslation(language);

  const steps = [
    { key: 'uploading', icon: FileText, label: t.uploading },
    { key: 'extracting', icon: Brain, label: t.extracting },
    { key: 'generating', icon: Presentation, label: t.generating },
  ];

  const getCurrentStep = () => {
    if (status === 'uploading') return 0;
    if (status === 'processing') return 1;
    if (status === 'completed') return 3;
    return 0;
  };

  const currentStep = getCurrentStep();
  const progress = (currentStep / 3) * 100;

  return (
    <Card className="p-8" data-testid="card-processing-status">
      <div className="flex flex-col items-center text-center">
        <div className="mb-6">
          {status === 'completed' ? (
            <div className="rounded-full bg-primary/10 p-4">
              <CheckCircle2 className="h-12 w-12 text-primary" />
            </div>
          ) : (
            <div className="rounded-full bg-primary/10 p-4">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
            </div>
          )}
        </div>

        <h3 className="mb-2 text-2xl font-semibold" data-testid="text-processing-title">
          {status === 'completed' ? t.complete : t.processing}
        </h3>

        {filename && (
          <p className="mb-6 text-sm text-muted-foreground font-mono" data-testid="text-filename">
            {filename}
          </p>
        )}

        <div className="w-full max-w-md mb-8">
          <Progress value={progress} className="h-2" data-testid="progress-processing" />
        </div>

        <div className="flex flex-col gap-4 w-full max-w-md">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = index === currentStep && status !== 'completed';
            const isCompleted = index < currentStep || status === 'completed';

            return (
              <div
                key={step.key}
                className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                  isActive ? 'bg-primary/5' : ''
                }`}
                data-testid={`step-${step.key}`}
              >
                <div
                  className={`rounded-full p-2 ${
                    isCompleted
                      ? 'bg-primary/20 text-primary'
                      : isActive
                      ? 'bg-primary/10 text-primary'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <Icon className={`h-5 w-5 ${isActive ? 'animate-pulse' : ''}`} />
                  )}
                </div>
                <span
                  className={`text-sm font-medium ${
                    isCompleted || isActive ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
