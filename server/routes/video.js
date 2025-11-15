import express from 'express';
import multer from 'multer';
import { v4 as uuidv4 } from 'uuid';
import path from 'path';
import { transcribeVideo } from '../services/transcription.js';
import { summarizeText } from '../services/summarization.js';
import { exportToTxt, exportToMarkdown, exportToDocx } from '../services/export.js';
import { extractAudio, deleteFile } from '../utils/fileHandler.js';

const router = express.Router();

// Configure multer for video uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, process.env.UPLOAD_DIR || './uploads');
  },
  filename: (req, file, cb) => {
    const uniqueName = `${uuidv4()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE || '524288000') // 500MB default
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /mp4|mov|avi|mkv|webm/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Nur Video-Dateien sind erlaubt (MP4, MOV, AVI, MKV, WEBM)'));
    }
  }
});

// Upload video
router.post('/upload', upload.single('video'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Keine Datei hochgeladen' });
    }

    res.json({
      success: true,
      fileId: path.parse(req.file.filename).name,
      filename: req.file.originalname,
      path: req.file.path,
      size: req.file.size
    });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Transcribe video
router.post('/transcribe', async (req, res) => {
  try {
    const { filePath } = req.body;

    if (!filePath) {
      return res.status(400).json({ error: 'Dateipfad fehlt' });
    }

    // Extract audio from video
    const audioPath = await extractAudio(filePath);

    // Transcribe using OpenAI Whisper
    const transcript = await transcribeVideo(audioPath);

    // Clean up audio file
    await deleteFile(audioPath);

    res.json({
      success: true,
      transcript: transcript.text,
      language: transcript.language
    });
  } catch (error) {
    console.error('Transcription error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Summarize transcript
router.post('/summarize', async (req, res) => {
  try {
    const { transcript, summaryType = 'medium' } = req.body;

    if (!transcript) {
      return res.status(400).json({ error: 'Transkript fehlt' });
    }

    const summary = await summarizeText(transcript, summaryType);

    res.json({
      success: true,
      summary
    });
  } catch (error) {
    console.error('Summarization error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Export to file
router.post('/export', async (req, res) => {
  try {
    const { transcript, summary, format, filename } = req.body;

    if (!transcript || !format) {
      return res.status(400).json({ error: 'Transkript und Format erforderlich' });
    }

    let content;
    let contentType;
    let fileExtension;

    switch (format) {
      case 'txt':
        content = await exportToTxt(transcript, summary);
        contentType = 'text/plain';
        fileExtension = 'txt';
        break;
      case 'md':
        content = await exportToMarkdown(transcript, summary);
        contentType = 'text/markdown';
        fileExtension = 'md';
        break;
      case 'docx':
        content = await exportToDocx(transcript, summary);
        contentType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        fileExtension = 'docx';
        break;
      default:
        return res.status(400).json({ error: 'Ungültiges Format' });
    }

    const exportFilename = `${filename || 'export'}.${fileExtension}`;

    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename="${exportFilename}"`);
    res.send(content);
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ error: error.message });
  }
});

// Delete video and associated files
router.delete('/delete/:filePath', async (req, res) => {
  try {
    const { filePath } = req.params;
    await deleteFile(filePath);
    res.json({ success: true });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
