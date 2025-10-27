import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { FileUpload } from '@/components/FileUpload';
import { ProcessingStatus } from '@/components/ProcessingStatus';
import { ResultsView } from '@/components/ResultsView';
import { ErrorView } from '@/components/ErrorView';
import { LanguageToggle } from '@/components/LanguageToggle';
import { ThemeToggle } from '@/components/ThemeToggle';
import { PresentationIcon } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';
import { apiRequest } from '@/lib/queryClient';
import type { ProcessingResult } from '@shared/schema';

export default function Home() {
  const { language } = useLanguage();
  const t = useTranslation(language);
  const [result, setResult] = useState<ProcessingResult | null>(null);

  const uploadMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('pdf', file);
      formData.append('language', language);

      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Upload failed');
      }

      return response.json() as Promise<ProcessingResult>;
    },
    onSuccess: (data) => {
      setResult(data);
    },
  });

  const handleFileSelect = (file: File) => {
    uploadMutation.mutate(file);
  };

  const handleStartOver = () => {
    setResult(null);
    uploadMutation.reset();
  };

  const handleRetry = () => {
    uploadMutation.reset();
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-primary/10 p-2">
              <PresentationIcon className="h-6 w-6 text-primary" />
            </div>
            <h1 className="text-xl font-semibold" data-testid="text-app-title">
              {t.appTitle}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <LanguageToggle />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-5xl mx-auto">
          {!uploadMutation.isPending && !result && !uploadMutation.isError && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-4xl font-semibold mb-3" data-testid="text-hero-title">
                  {t.uploadTitle}
                </h2>
                <p className="text-lg text-muted-foreground" data-testid="text-hero-description">
                  {t.uploadDescription}
                </p>
              </div>
              <FileUpload
                onFileSelect={handleFileSelect}
                isProcessing={uploadMutation.isPending}
              />
            </div>
          )}

          {uploadMutation.isPending && (
            <ProcessingStatus
              status="processing"
              filename={uploadMutation.variables?.name}
            />
          )}

          {uploadMutation.isError && (
            <ErrorView
              error={uploadMutation.error?.message || 'Unknown error'}
              onRetry={handleRetry}
            />
          )}

          {result && (
            <ResultsView
              slides={result.slides}
              downloadUrl={result.downloadUrl}
              onStartOver={handleStartOver}
            />
          )}
        </div>
      </main>

      <footer className="border-t mt-24">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>PDF to Presentation Converter | Powered by AI</p>
        </div>
      </footer>
    </div>
  );
}
