# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Video2Summary** (transkripte) is a full-stack web application for AI-powered video transcription and summarization. Users upload video files, which are automatically transcribed using OpenAI Whisper and summarized using GPT-4. The application is built with Node.js/Express backend and React frontend.

## Tech Stack

### Backend
- **Framework**: Express.js (Node.js)
- **File Upload**: Multer
- **Audio Processing**: fluent-ffmpeg
- **AI Services**: OpenAI API (Whisper for transcription, GPT-4 for summarization)
- **Document Generation**: docx library
- **Storage**: Local filesystem with automatic cleanup

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **HTTP Client**: Axios
- **Styling**: Custom CSS with gradient design

## Commands

### Development
```bash
# Install all dependencies (root and client)
npm run install-all

# Run backend and frontend concurrently
npm run dev

# Run backend only
npm run server

# Run frontend only
npm run client
```

### Production
```bash
# Build frontend for production
npm run build

# Start production server
npm start
```

### Testing
```bash
# Tests not yet implemented
npm test
```

## Architecture

### Directory Structure
```
server/
├── index.js              # Express server entry point
├── routes/
│   └── video.js         # API endpoints: upload, transcribe, summarize, export
├── services/
│   ├── transcription.js # OpenAI Whisper integration
│   ├── summarization.js # GPT-4 text summarization (3 detail levels)
│   └── export.js        # Export to TXT, MD, DOCX
└── utils/
    ├── fileHandler.js   # FFmpeg audio extraction, file operations
    └── cleanup.js       # Auto-delete old files (hourly cron)

client/
├── src/
│   ├── components/
│   │   ├── VideoUploader.jsx    # Drag-drop upload with progress
│   │   ├── TranscriptDisplay.jsx # Show transcript, trigger summarization
│   │   ├── SummaryDisplay.jsx    # Display AI summary
│   │   └── ExportButtons.jsx     # Download as TXT/MD/DOCX
│   ├── App.jsx          # Main app with state management
│   └── main.jsx         # React entry point
└── vite.config.js       # Proxy API calls to backend
```

### Data Flow
1. User uploads video → Multer saves to `./uploads/`
2. Backend extracts audio with FFmpeg → temporary MP3 file
3. Audio sent to OpenAI Whisper API → transcript returned
4. User requests summary → transcript sent to GPT-4 with prompt template
5. Results displayed in frontend → user can export to file formats

### API Endpoints

All endpoints are prefixed with `/api/video`:

- `POST /upload` - Upload video (multipart/form-data)
- `POST /transcribe` - Transcribe video audio (requires filePath)
- `POST /summarize` - Generate summary (requires transcript, optional summaryType)
- `POST /export` - Export to file (requires transcript, summary, format)
- `DELETE /delete/:filePath` - Delete video file

Health check: `GET /api/health`

## Configuration

### Environment Variables (.env)

Required:
- `OPENAI_API_KEY` - OpenAI API key for Whisper and GPT-4

Optional:
- `PORT` - Backend port (default: 3001)
- `NODE_ENV` - Environment (development/production)
- `UPLOAD_DIR` - Upload directory (default: ./uploads)
- `MAX_FILE_SIZE` - Max upload size in bytes (default: 524288000 = 500MB)
- `RETENTION_HOURS` - Auto-delete files after N hours (default: 24)
- `CLIENT_URL` - Frontend URL for CORS (default: http://localhost:5173)

### Prerequisites
- Node.js 18+
- FFmpeg installed on system (`brew install ffmpeg` on macOS)
- OpenAI API key with access to Whisper and GPT-4

## Key Implementation Details

### Transcription (server/services/transcription.js)
- Uses OpenAI `whisper-1` model
- Default language: German (`language: 'de'`) - remove for auto-detect
- Returns verbose JSON with text, language, duration
- Audio file format: MP3 at 128kbps

### Summarization (server/services/summarization.js)
- Three summary types: `short`, `medium`, `detailed`
- German prompts with structured output
- Uses `gpt-4-turbo-preview` model
- Token limits: 500 (short), 1500 (medium), 3000 (detailed)

### Export Formats (server/services/export.js)
- **TXT**: Plain text with section dividers
- **Markdown**: Headers, formatting, metadata
- **DOCX**: Word document with headings and paragraphs using docx library

### File Cleanup (server/utils/cleanup.js)
- Runs every hour via `setInterval` in server/index.js
- Deletes files older than `RETENTION_HOURS`
- Logs all deletion operations

### Frontend State Management
- Main state in App.jsx: `uploadedVideo`, `transcript`, `summary`
- Processing state: `isProcessing`, `currentStep` (for user feedback)
- Props passed down to child components
- Axios for all API communication

## Development Notes

- Primary UI language: German
- Error messages in German
- All async operations use async/await pattern
- File uploads use FormData with progress tracking
- FFmpeg must be installed on system (not npm package)
- Uploaded videos are NOT deleted automatically after processing - only via retention policy
- Frontend proxies `/api` to backend via Vite config

## Known Limitations

- No user authentication/authorization
- No database - files stored on filesystem
- No video streaming - full upload required
- No batch processing
- Single OpenAI API key for all users
- No rate limiting implemented

## Future Enhancement Ideas

See TODO.md for detailed future tasks and improvements.
