import ffmpeg from 'fluent-ffmpeg';
import fs from 'fs/promises';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

/**
 * Extract audio from video file
 * @param {string} videoPath - Path to video file
 * @returns {Promise<string>} - Path to extracted audio file
 */
export async function extractAudio(videoPath) {
  return new Promise((resolve, reject) => {
    const audioPath = videoPath.replace(path.extname(videoPath), `_${uuidv4()}.mp3`);

    console.log('Extracting audio from:', videoPath);

    ffmpeg(videoPath)
      .noVideo()
      .audioCodec('libmp3lame')
      .audioBitrate(128)
      .format('mp3')
      .on('end', () => {
        console.log('Audio extraction completed:', audioPath);
        resolve(audioPath);
      })
      .on('error', (err) => {
        console.error('Audio extraction error:', err);
        reject(new Error(`Audio-Extraktion fehlgeschlagen: ${err.message}`));
      })
      .save(audioPath);
  });
}

/**
 * Delete a file
 * @param {string} filePath - Path to file to delete
 */
export async function deleteFile(filePath) {
  try {
    await fs.unlink(filePath);
    console.log('File deleted:', filePath);
  } catch (error) {
    if (error.code !== 'ENOENT') {
      console.error('Error deleting file:', error);
      throw error;
    }
  }
}

/**
 * Get file size in MB
 * @param {string} filePath - Path to file
 * @returns {Promise<number>}
 */
export async function getFileSizeMB(filePath) {
  const stats = await fs.stat(filePath);
  return stats.size / (1024 * 1024);
}

/**
 * Check if file exists
 * @param {string} filePath - Path to file
 * @returns {Promise<boolean>}
 */
export async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}
