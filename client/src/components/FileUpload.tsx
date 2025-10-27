import { useCallback, useState } from 'react';
import { Upload, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/lib/i18n';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  isProcessing: boolean;
}

export function FileUpload({ onFileSelect, isProcessing }: FileUploadProps) {
  const { language } = useLanguage();
  const t = useTranslation(language);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    const pdfFile = files.find(f => f.type === 'application/pdf');
    
    if (pdfFile && !isProcessing) {
      onFileSelect(pdfFile);
    }
  }, [onFileSelect, isProcessing]);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf' && !isProcessing) {
      onFileSelect(file);
    }
  };

  return (
    <Card
      className={`border-2 border-dashed transition-all duration-200 ${
        isDragging ? 'border-primary bg-primary/5' : 'border-border'
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      data-testid="dropzone-upload"
    >
      <div className="flex flex-col items-center justify-center p-12 text-center">
        <div className="mb-6 rounded-full bg-primary/10 p-6">
          <FileText className="h-12 w-12 text-primary" />
        </div>
        
        <h3 className="mb-2 text-xl font-semibold" data-testid="text-upload-title">
          {t.dropzone}
        </h3>
        
        <p className="mb-6 text-sm text-muted-foreground">
          {t.or}
        </p>
        
        <label htmlFor="file-upload">
          <Button
            type="button"
            size="lg"
            disabled={isProcessing}
            onClick={() => document.getElementById('file-upload')?.click()}
            data-testid="button-browse-files"
          >
            <Upload className="mr-2 h-5 w-5" />
            {t.browse}
          </Button>
        </label>
        
        <input
          id="file-upload"
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileInput}
          className="hidden"
          disabled={isProcessing}
          data-testid="input-file-upload"
        />
        
        <p className="mt-4 text-xs text-muted-foreground" data-testid="text-supported-formats">
          {t.supportedFormats}
        </p>
      </div>
    </Card>
  );
}
