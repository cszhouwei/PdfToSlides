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
  const fullText = textResult.text;

  // Use OpenAI to analyze and structure the content
  const systemPrompt = language === 'zh' 
    ? `你是一个专业的演示文稿助手。分析提供的PDF文本内容，并将其转换为结构化的幻灯片。
对于每一页或每个主要部分，提取：
1. 标题（清晰简洁）
2. 3-5个要点
3. 是否包含图表、表格或数据可视化的信息

以JSON格式返回结果，包含一个slides数组。`
    : `You are a professional presentation assistant. Analyze the provided PDF text content and convert it into structured slides.
For each page or major section, extract:
1. A title (clear and concise)
2. 3-5 key points
3. Whether there are charts, tables, or data visualizations

Return the result in JSON format with a slides array.`;

  const userPrompt = language === 'zh'
    ? `将以下PDF内容转换为幻灯片。PDF有${pageCount}页。

PDF内容：
${fullText.substring(0, 12000)}

请返回JSON格式：
{
  "slides": [
    {
      "pageNumber": 1,
      "title": "标题",
      "keyPoints": ["要点1", "要点2", "要点3"],
      "hasChart": false,
      "chartDescription": "图表描述（如果有）"
    }
  ]
}`
    : `Convert the following PDF content into slides. The PDF has ${pageCount} pages.

PDF Content:
${fullText.substring(0, 12000)}

Please return in JSON format:
{
  "slides": [
    {
      "pageNumber": 1,
      "title": "Title",
      "keyPoints": ["Point 1", "Point 2", "Point 3"],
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
