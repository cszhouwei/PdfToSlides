# PDF to Presentation Converter

## Project Overview
A full-stack web application that converts PDF documents into PowerPoint presentations using AI-powered content extraction. Built with React, Express, and OpenAI integration.

## Features
- **PDF Upload**: Drag-and-drop or browse to upload PDF files (up to 50MB)
- **AI Content Extraction**: Uses OpenAI GPT-5 to intelligently analyze PDF content and extract:
  - Page titles
  - Key points (3-5 per slide)
  - Chart/table detection and descriptions
- **PPTX Generation**: Creates professional PowerPoint presentations with:
  - Title slide
  - Content slides with bullet points
  - Chart placeholders where detected
  - Proper formatting and styling
- **Bilingual Support**: Complete UI translation between English and Chinese (中文)
- **Dark Mode**: Toggle between light and dark themes with persistence
- **Download**: Generated PPTX files are immediately downloadable

## Architecture

### Frontend (React + TypeScript)
- **Pages**: Home page with multi-step workflow
- **Components**:
  - `FileUpload`: Drag-and-drop PDF upload interface
  - `ProcessingStatus`: Real-time processing progress with steps
  - `SlidePreview`: Visual preview of extracted slides
  - `ResultsView`: Grid display of all slides with download button
  - `ErrorView`: Error handling with retry functionality
  - `LanguageToggle`: EN/中文 language switcher
  - `ThemeToggle`: Light/dark mode toggle
- **State Management**: React Query for API calls, Context for language/theme
- **Styling**: Tailwind CSS + Shadcn UI components

### Backend (Express + Node.js)
- **PDF Processing**: 
  - Uses pdf-parse library to extract text from PDFs
  - Page counting and text extraction
- **AI Integration**:
  - OpenAI GPT-5 via Replit AI Integrations (no API key required)
  - Structured JSON output for slide data
  - Language-aware prompts (EN/ZH)
- **PPTX Generation**:
  - PptxGenJS library for PowerPoint creation
  - Professional slide templates
  - Bullet points, titles, and chart placeholders
- **File Management**:
  - Multer for file uploads
  - Downloads directory for generated files
  - Static file serving for downloads

## Data Flow
1. User uploads PDF file
2. Backend extracts text using pdf-parse
3. Text sent to OpenAI with language-specific prompts
4. AI returns structured slide data (titles, points, charts)
5. Backend generates PPTX file using slide data
6. File saved to downloads directory
7. Frontend receives download URL and displays slide previews
8. User downloads generated PPTX

## API Endpoints

### POST `/api/upload`
Upload and process PDF file
- **Body**: FormData with `pdf` file and `language` (en/zh)
- **Response**: `ProcessingResult` with slides and downloadUrl

### GET `/api/health`
Health check endpoint

### GET `/downloads/:filename`
Download generated PPTX files

## Technology Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI, React Query, Wouter
- **Backend**: Express, TypeScript, Multer
- **PDF Processing**: pdf-parse
- **AI**: OpenAI GPT-5 (via Replit AI Integrations)
- **PPTX Generation**: PptxGenJS
- **Internationalization**: Custom i18n system with Context

## Development
The application is configured to run with `npm run dev`:
- Backend: Express server on port 5000
- Frontend: Vite dev server with HMR
- All routes served through the same port

## Environment Variables
- `AI_INTEGRATIONS_OPENAI_BASE_URL`: Automatically set by Replit
- `AI_INTEGRATIONS_OPENAI_API_KEY`: Automatically set by Replit
- `NODE_ENV`: Set to 'development' during dev

## File Structure
```
/client          # Frontend React app
  /src
    /components  # Reusable UI components
    /contexts    # Language and Theme contexts
    /lib         # Utilities and i18n
    /pages       # Page components
/server          # Backend Express app
  /lib           # PDF processing, OpenAI, PPTX generation
/shared          # Shared TypeScript schemas
/downloads       # Generated PPTX files (created at runtime)
```

## Design System
- Primary color: Purple/Indigo (#6366F1)
- Typography: Inter (UI), JetBrains Mono (code/filenames)
- Spacing: Consistent 4, 8, 12, 16px units
- Components: Shadcn UI with custom theme
- Responsive: Mobile-first with breakpoints for tablet/desktop

## Recent Changes
- **Fixed page-to-slide mapping**: Each PDF page now generates one independent slide (no merging)
- Fixed pdf-parse ESM import using PDFParse constructor with data parameter
- Fixed pptxgenjs ESM import using dynamic import with .default access
- Improved AI prompts to preserve PDF page structure with clear separators
- Implemented complete bilingual support (EN/中文)
- Added dark mode with system preference detection
- Created professional slide templates
- Added comprehensive error handling

## Known Limitations
- Maximum PDF file size: 50MB
- PDF text extraction quality depends on PDF format
- Charts/images are represented as placeholders (not extracted)
- AI processing limited to first ~12,000 characters of PDF text

## Future Enhancements
- Custom template selection
- Manual slide editing before export
- Actual chart/image extraction
- Batch PDF processing
- More language options
- Cloud storage integration
