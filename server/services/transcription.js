import OpenAI from 'openai';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/**
 * Transcribe audio file using OpenAI Whisper API
 * @param {string} audioPath - Path to audio file
 * @returns {Promise<{text: string, language: string}>}
 */
export async function transcribeVideo(audioPath) {
  try {
    console.log('Starting transcription for:', audioPath);

    const transcription = await openai.audio.transcriptions.create({
      file: fs.createReadStream(audioPath),
      model: 'whisper-1',
      language: 'de', // German as default, remove to auto-detect
      response_format: 'verbose_json'
    });

    console.log('Transcription completed. Language:', transcription.language);

    return {
      text: transcription.text,
      language: transcription.language || 'unknown',
      duration: transcription.duration
    };
  } catch (error) {
    console.error('Transcription error:', error);
    throw new Error(`Transkription fehlgeschlagen: ${error.message}`);
  }
}
