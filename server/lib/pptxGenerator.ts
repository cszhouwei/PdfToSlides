import type { ExtractedSlide } from '@shared/schema';

export async function generatePPTX(
  slides: ExtractedSlide[],
  filename: string,
  language: 'en' | 'zh'
): Promise<Buffer> {
  // Dynamic import for ESM compatibility
  const PptxGenJSModule = await import('pptxgenjs');
  const PptxGenJS = PptxGenJSModule.default;
  
  const pptx = new PptxGenJS();

  // Set presentation properties
  pptx.author = 'PDF to Presentation Converter';
  pptx.title = filename.replace('.pdf', '');
  pptx.subject = 'AI-Generated Presentation';

  // Title slide
  const titleSlide = pptx.addSlide();
  titleSlide.background = { color: '6366F1' };
  
  titleSlide.addText(
    language === 'zh' ? 'AI 生成的演示文稿' : 'AI-Generated Presentation',
    {
      x: 0.5,
      y: 2.5,
      w: 9,
      h: 1.5,
      fontSize: 44,
      bold: true,
      color: 'FFFFFF',
      align: 'center',
    }
  );

  titleSlide.addText(
    filename.replace('.pdf', ''),
    {
      x: 0.5,
      y: 4.0,
      w: 9,
      h: 0.5,
      fontSize: 24,
      color: 'E0E7FF',
      align: 'center',
    }
  );

  // Content slides
  for (const slideData of slides) {
    const slide = pptx.addSlide();
    
    // Add title
    slide.addText(slideData.title, {
      x: 0.5,
      y: 0.5,
      w: 9,
      h: 0.75,
      fontSize: 32,
      bold: true,
      color: '1E293B',
    });

    // Add key points
    const bullets = slideData.keyPoints.map(point => ({
      text: point,
      options: { bullet: true, fontSize: 18, color: '475569' }
    }));

    slide.addText(bullets, {
      x: 0.5,
      y: 1.5,
      w: 5.5,
      h: 4.0,
      fontSize: 18,
      color: '475569',
      valign: 'top',
    });

    // Add chart placeholder if needed
    if (slideData.hasChart) {
      slide.addShape(pptx.ShapeType.rect, {
        x: 6.5,
        y: 1.5,
        w: 3.0,
        h: 3.0,
        fill: { color: 'F1F5F9' },
        line: { color: 'CBD5E1', width: 2 },
      });

      slide.addText(
        language === 'zh' ? '图表占位符' : 'Chart Placeholder',
        {
          x: 6.5,
          y: 3.0,
          w: 3.0,
          h: 0.5,
          fontSize: 14,
          color: '64748B',
          align: 'center',
          italic: true,
        }
      );

      if (slideData.chartDescription) {
        slide.addText(slideData.chartDescription, {
          x: 6.5,
          y: 4.7,
          w: 3.0,
          h: 0.3,
          fontSize: 10,
          color: '94A3B8',
          align: 'center',
        });
      }
    }

    // Add slide number
    slide.addText(
      `${slideData.pageNumber}`,
      {
        x: 9.0,
        y: 5.3,
        w: 0.5,
        h: 0.3,
        fontSize: 12,
        color: '94A3B8',
        align: 'right',
      }
    );
  }

  // Generate the PPTX file as a buffer
  const pptxData = await pptx.write({ outputType: 'nodebuffer' });
  return pptxData as Buffer;
}
