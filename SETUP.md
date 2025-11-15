# Quick Setup Guide - Video2Summary

Get Video2Summary up and running in minutes!

## Prerequisites Checklist

Before you begin, ensure you have:

- [ ] **Node.js 18 or higher** installed
  - Check: `node --version`
  - Download: https://nodejs.org/

- [ ] **npm** (comes with Node.js)
  - Check: `npm --version`

- [ ] **FFmpeg** installed on your system
  - Check: `ffmpeg -version`
  - macOS: `brew install ffmpeg`
  - Ubuntu: `sudo apt install ffmpeg`
  - Windows: Download from https://ffmpeg.org/download.html

- [ ] **OpenAI API Key**
  - Get one at: https://platform.openai.com/api-keys
  - Ensure you have credits and access to Whisper and GPT-4

---

## Installation Steps

### 1. Install Dependencies

```bash
# Install both backend and frontend dependencies
npm run install-all
```

This will install:
- Root dependencies (Express, OpenAI, FFmpeg, etc.)
- Client dependencies (React, Vite, Axios)

### 2. Configure Environment Variables

```bash
# Copy the example environment file
cp .env.example .env
```

Edit the `.env` file and add your OpenAI API key:

```env
OPENAI_API_KEY=sk-your-actual-api-key-here
```

You can keep the other default values or customize them:
- `PORT=3001` (backend port)
- `MAX_FILE_SIZE=524288000` (500MB max upload)
- `RETENTION_HOURS=24` (auto-delete files after 24 hours)

### 3. Verify FFmpeg Installation

```bash
ffmpeg -version
```

You should see FFmpeg version information. If not, install FFmpeg first (see Prerequisites).

---

## Running the Application

### Development Mode (Recommended for Testing)

Start both backend and frontend with one command:

```bash
npm run dev
```

This will start:
- **Backend**: http://localhost:3001
- **Frontend**: http://localhost:5173

Open your browser and navigate to **http://localhost:5173**

### Run Backend and Frontend Separately (Optional)

In one terminal:
```bash
npm run server
```

In another terminal:
```bash
npm run client
```

---

## First Test

1. Open http://localhost:5173 in your browser
2. You should see the Video2Summary interface
3. Upload a short video (MP4, MOV, AVI, MKV, or WEBM)
4. Wait for the upload to complete
5. Click "Transkribieren" to transcribe the video
6. Once transcription is done, select a summary type
7. Click "Zusammenfassen" to generate a summary
8. Export the results in your preferred format

---

## Troubleshooting

### "Cannot find module" errors
```bash
# Reinstall dependencies
rm -rf node_modules client/node_modules
npm run install-all
```

### "FFmpeg not found" error
- Make sure FFmpeg is installed: `ffmpeg -version`
- On macOS: `brew install ffmpeg`
- On Ubuntu: `sudo apt install ffmpeg`
- Restart your terminal after installation

### "OpenAI API error" or "Unauthorized"
- Check your API key in `.env`
- Ensure there are no extra spaces or quotes
- Verify your OpenAI account has credits
- Test your key:
  ```bash
  curl https://api.openai.com/v1/models \
    -H "Authorization: Bearer YOUR_API_KEY"
  ```

### Port already in use
- Change `PORT` in `.env` to another port (e.g., 3002)
- Also update the proxy in `client/vite.config.js` to match

### Upload fails
- Check file size (default max: 500MB)
- Increase `MAX_FILE_SIZE` in `.env` if needed
- Ensure `uploads/` directory exists and is writable

### Frontend can't connect to backend
- Ensure backend is running on port 3001
- Check CORS settings in `.env` (CLIENT_URL)
- Check browser console for errors

---

## What's Next?

- Read **DOCUMENTATION.md** for detailed information
- Check **TODO.md** for future enhancement ideas
- See **CLAUDE.md** for architectural details

---

## Quick Commands Reference

```bash
# Development
npm run dev              # Start both backend and frontend
npm run server          # Start backend only
npm run client          # Start frontend only

# Production
npm run build           # Build frontend
npm start              # Start production server

# Maintenance
npm run install-all    # Install all dependencies
```

---

## System Requirements

**Minimum:**
- 2 GB RAM
- 10 GB free disk space (for video uploads)
- Stable internet connection (for OpenAI API)

**Recommended:**
- 4+ GB RAM
- 50+ GB free disk space
- Fast internet connection
- Multi-core CPU (for faster FFmpeg processing)

---

## Getting Help

If you encounter issues:

1. Check the **Troubleshooting** section above
2. Review **DOCUMENTATION.md** for detailed information
3. Verify all prerequisites are installed correctly
4. Check server logs for error messages
5. Check browser console for frontend errors

---

## Success! 🎉

If you can upload a video, transcribe it, and generate a summary, you're all set!

**Happy transcribing!**
