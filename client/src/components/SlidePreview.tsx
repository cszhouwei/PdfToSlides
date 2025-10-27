import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BarChart3 } from 'lucide-react';
import type { ExtractedSlide } from '@shared/schema';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';

interface SlidePreviewProps {
  slide: ExtractedSlide;
}

export function SlidePreview({ slide }: SlidePreviewProps) {
  const { language } = useLanguage();
  const t = useTranslation(language);

  return (
    <Card className="overflow-hidden hover-elevate" data-testid={`card-slide-${slide.pageNumber}`}>
      <div className="aspect-[16/9] bg-gradient-to-br from-primary/5 to-primary/10 p-6 flex flex-col">
        <div className="flex items-start justify-between mb-4">
          <Badge variant="secondary" className="text-xs" data-testid={`badge-slide-number-${slide.pageNumber}`}>
            {t.slide} {slide.pageNumber}
          </Badge>
          {slide.hasChart && (
            <div className="rounded-md bg-background/50 p-2">
              <BarChart3 className="h-4 w-4 text-primary" />
            </div>
          )}
        </div>

        <h4 className="text-lg font-semibold mb-3 line-clamp-2" data-testid={`text-slide-title-${slide.pageNumber}`}>
          {slide.title || t.noContent}
        </h4>

        <div className="flex-1 space-y-2">
          {slide.keyPoints.slice(0, 3).map((point, index) => (
            <div key={index} className="flex items-start gap-2">
              <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
              <p className="text-sm text-muted-foreground line-clamp-1" data-testid={`text-keypoint-${slide.pageNumber}-${index}`}>
                {point}
              </p>
            </div>
          ))}
        </div>

        {slide.hasChart && slide.chartDescription && (
          <div className="mt-3 pt-3 border-t border-border/50">
            <p className="text-xs text-muted-foreground italic" data-testid={`text-chart-desc-${slide.pageNumber}`}>
              {t.chartPlaceholder}: {slide.chartDescription}
            </p>
          </div>
        )}
      </div>
    </Card>
  );
}
