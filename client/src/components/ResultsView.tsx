import { Download, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { SlidePreview } from './SlidePreview';
import type { ExtractedSlide } from '@shared/schema';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';

interface ResultsViewProps {
  slides: ExtractedSlide[];
  downloadUrl: string;
  onStartOver: () => void;
}

export function ResultsView({ slides, downloadUrl, onStartOver }: ResultsViewProps) {
  const { language } = useLanguage();
  const t = useTranslation(language);

  return (
    <div className="space-y-6">
      <Card className="p-6" data-testid="card-results-header">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-semibold mb-1" data-testid="text-results-title">
              {t.complete}
            </h2>
            <p className="text-sm text-muted-foreground" data-testid="text-slides-count">
              {slides.length} {t.slides}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={onStartOver}
              data-testid="button-start-over"
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              {t.startOver}
            </Button>
            <Button asChild data-testid="button-download-pptx">
              <a href={downloadUrl} download>
                <Download className="mr-2 h-4 w-4" />
                {t.downloadPPTX}
              </a>
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {slides.map((slide) => (
          <SlidePreview key={slide.pageNumber} slide={slide} />
        ))}
      </div>
    </div>
  );
}
