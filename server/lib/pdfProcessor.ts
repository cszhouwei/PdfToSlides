import { openai } from './openai';
import type { ExtractedSlide } from '@shared/schema';

export async function extractContentFromPDF(
  buffer: Buffer,
  language: 'en' | 'zh'
): Promise<ExtractedSlide[]> {
  // Parse PDF to extract text - using dynamic import for ESM compatibility
  const { PDFParse } = await import('pdf-parse');
  
  // Convert Buffer to Uint8Array for pdf-parse
  const uint8Array = new Uint8Array(buffer);
  const pdfParse = new PDFParse({ data: uint8Array });
  
  // Get info and text
  const info = await pdfParse.getInfo();
  const textResult = await pdfParse.getText();
  const pageCount = info.total || 1;
  
  // Build page-by-page text with clear separators
  let pageTexts = '';
  const maxPagesToProcess = Math.min(pageCount, 20); // Limit to 20 pages
  
  for (let i = 0; i < maxPagesToProcess; i++) {
    const pageNum = i + 1;
    const pageText = textResult.pages[i]?.text || '';
    if (pageText.trim()) {
      pageTexts += `\n\n=== 第 ${pageNum} 页 / Page ${pageNum} ===\n${pageText.substring(0, 600)}\n`;
    }
  }

  // Use OpenAI to analyze and structure the content
  const systemPrompt = language === 'zh' 
    ? `你是一个专业的演示文稿助手。分析提供的PDF文本内容，并将其转换为结构化的幻灯片。

重要规则：
1. 每个PDF页面必须生成一个独立的slide（不要合并多个页面）
2. 对于每一页，提取：
   - 标题（清晰简洁，如果页面有编号如"01"，保留在标题中）
   - 2-5个要点（如果内容较少，可以少于3个；如果是标题页，可以只提取标题信息）
   - 是否包含图表、表格或数据可视化
3. 保持原PDF的页面顺序

以JSON格式返回结果，包含一个slides数组。`
    : `You are a professional presentation assistant. Analyze the provided PDF text content and convert it into structured slides.

Important rules:
1. Each PDF page must generate a separate slide (do not merge multiple pages)
2. For each page, extract:
   - Title (clear and concise, keep page numbers like "01" in the title if present)
   - 2-5 key points (can be fewer if content is limited; for title pages, just extract the title)
   - Whether there are charts, tables, or data visualizations
3. Maintain the original PDF page order

Return the result in JSON format with a slides array.`;

  const userPrompt = language === 'zh'
    ? `将以下PDF内容转换为幻灯片。PDF共有${pageCount}页，每页内容用"==="分隔。

请为每个PDF页面生成一个独立的slide，共${maxPagesToProcess}个slides：

${pageTexts}

请返回JSON格式（必须为每个页面生成一个独立的slide）：
{
  "slides": [
    {
      "pageNumber": 1,
      "title": "标题",
      "keyPoints": ["要点1", "要点2"],
      "hasChart": false,
      "chartDescription": "图表描述（如果有）"
    }
  ]
}`
    : `Convert the following PDF content into slides. The PDF has ${pageCount} pages, each page is separated by "===".

Please generate a separate slide for each PDF page, total ${maxPagesToProcess} slides:

${pageTexts}

Please return in JSON format (must generate one slide per page):
{
  "slides": [
    {
      "pageNumber": 1,
      "title": "Title",
      "keyPoints": ["Point 1", "Point 2"],
      "hasChart": false,
      "chartDescription": "Chart description (if any)"
    }
  ]
}`;

  try {
    // the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
    const completion = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
      response_format: { type: "json_object" },
      max_completion_tokens: 8192,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No content returned from OpenAI');
    }

    const result = JSON.parse(content);
    return result.slides || [];
  } catch (error) {
    console.error('Error extracting content with AI:', error);
    
    // Fallback: Create basic slides from page count
    const fallbackSlides: ExtractedSlide[] = [];
    for (let i = 1; i <= Math.min(pageCount, 10); i++) {
      fallbackSlides.push({
        pageNumber: i,
        title: language === 'zh' ? `第 ${i} 页` : `Page ${i}`,
        keyPoints: [
          language === 'zh' ? '从PDF提取的内容' : 'Content extracted from PDF'
        ],
        hasChart: false,
      });
    }
    return fallbackSlides;
  }
}
