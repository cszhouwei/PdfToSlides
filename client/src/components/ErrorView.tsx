import { AlertCircle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';

interface ErrorViewProps {
  error: string;
  onRetry: () => void;
}

export function ErrorView({ error, onRetry }: ErrorViewProps) {
  const { language } = useLanguage();
  const t = useTranslation(language);

  return (
    <Card className="p-12" data-testid="card-error">
      <div className="flex flex-col items-center text-center">
        <div className="mb-6 rounded-full bg-destructive/10 p-6">
          <AlertCircle className="h-12 w-12 text-destructive" />
        </div>
        
        <h3 className="mb-2 text-2xl font-semibold" data-testid="text-error-title">
          {t.error}
        </h3>
        
        <p className="mb-6 text-muted-foreground max-w-md" data-testid="text-error-message">
          {t.errorOccurred}
        </p>

        <p className="mb-6 text-sm text-muted-foreground font-mono max-w-md" data-testid="text-error-details">
          {error}
        </p>
        
        <Button onClick={onRetry} data-testid="button-retry">
          <RotateCcw className="mr-2 h-4 w-4" />
          {t.tryAgain}
        </Button>
      </div>
    </Card>
  );
}
