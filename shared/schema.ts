import { z } from "zod";

// PDF Processing Job Schema
export const pdfJobSchema = z.object({
  id: z.string(),
  filename: z.string(),
  status: z.enum(['uploading', 'processing', 'completed', 'failed']),
  pageCount: z.number().optional(),
  extractedContent: z.array(z.object({
    pageNumber: z.number(),
    title: z.string().optional(),
    keyPoints: z.array(z.string()),
    hasChart: z.boolean(),
    chartDescription: z.string().optional(),
  })).optional(),
  pptxUrl: z.string().optional(),
  error: z.string().optional(),
  createdAt: z.string(),
});

export type PdfJob = z.infer<typeof pdfJobSchema>;

// Upload request
export const uploadRequestSchema = z.object({
  filename: z.string(),
  language: z.enum(['en', 'zh']),
});

export type UploadRequest = z.infer<typeof uploadRequestSchema>;

// Extraction response
export const extractedSlideSchema = z.object({
  pageNumber: z.number(),
  title: z.string(),
  keyPoints: z.array(z.string()),
  hasChart: z.boolean(),
  chartDescription: z.string().optional(),
});

export type ExtractedSlide = z.infer<typeof extractedSlideSchema>;

export const processingResultSchema = z.object({
  jobId: z.string(),
  filename: z.string(),
  slides: z.array(extractedSlideSchema),
  downloadUrl: z.string(),
});

export type ProcessingResult = z.infer<typeof processingResultSchema>;
