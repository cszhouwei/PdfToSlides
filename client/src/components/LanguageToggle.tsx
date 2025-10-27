import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 bg-muted rounded-lg p-1" data-testid="language-toggle">
      <Button
        size="sm"
        variant={language === 'en' ? 'default' : 'ghost'}
        onClick={() => setLanguage('en')}
        className="h-8 px-3 text-sm"
        data-testid="button-language-en"
      >
        EN
      </Button>
      <Button
        size="sm"
        variant={language === 'zh' ? 'default' : 'ghost'}
        onClick={() => setLanguage('zh')}
        className="h-8 px-3 text-sm"
        data-testid="button-language-zh"
      >
        中文
      </Button>
    </div>
  );
}
