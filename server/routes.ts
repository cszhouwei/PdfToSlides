import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import path from "path";
import { promises as fs } from "fs";
import { extractContentFromPDF } from "./lib/pdfProcessor";
import { generatePPTX } from "./lib/pptxGenerator";

// Configure multer for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB
  },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Ensure downloads directory exists
  const downloadsDir = path.join(process.cwd(), 'downloads');
  try {
    await fs.mkdir(downloadsDir, { recursive: true });
  } catch (error) {
    console.error('Error creating downloads directory:', error);
  }

  // Serve static files from downloads directory
  app.use('/downloads', async (req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    next();
  });
  app.use('/downloads', await import('express').then(m => m.default.static(downloadsDir)));

  // Upload and process PDF endpoint
  app.post('/api/upload', upload.single('pdf'), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'No file uploaded' });
      }

      const language = req.body.language || 'en';
      if (language !== 'en' && language !== 'zh') {
        return res.status(400).json({ message: 'Invalid language' });
      }

      const filename = req.file.originalname;
      const buffer = req.file.buffer;

      // Extract content from PDF using AI
      console.log(`Processing PDF: ${filename}`);
      const slides = await extractContentFromPDF(buffer, language);

      if (slides.length === 0) {
        return res.status(400).json({ message: 'No content could be extracted from the PDF' });
      }

      // Generate PPTX
      console.log(`Generating PPTX with ${slides.length} slides`);
      const pptxBuffer = await generatePPTX(slides, filename, language);

      // Save PPTX to downloads directory
      const pptxFilename = `${filename.replace('.pdf', '')}_${Date.now()}.pptx`;
      const pptxPath = path.join(downloadsDir, pptxFilename);
      await fs.writeFile(pptxPath, pptxBuffer);

      // Return result
      const downloadUrl = `/downloads/${pptxFilename}`;
      
      res.json({
        jobId: Date.now().toString(),
        filename,
        slides,
        downloadUrl,
      });
    } catch (error) {
      console.error('Error processing PDF:', error);
      res.status(500).json({
        message: error instanceof Error ? error.message : 'Failed to process PDF'
      });
    }
  });

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  const httpServer = createServer(app);

  return httpServer;
}
