import fs from 'fs/promises';
import path from 'path';

/**
 * Clean up old files based on retention policy
 * @param {string} directory - Directory to clean
 * @param {number} retentionHours - How many hours to keep files
 */
export async function cleanupOldFiles(directory, retentionHours = 24) {
  try {
    console.log(`Running cleanup for directory: ${directory}`);

    const files = await fs.readdir(directory);
    const now = Date.now();
    const retentionMs = retentionHours * 60 * 60 * 1000;
    let deletedCount = 0;

    for (const file of files) {
      const filePath = path.join(directory, file);
      const stats = await fs.stat(filePath);

      if (stats.isFile() && (now - stats.mtimeMs) > retentionMs) {
        await fs.unlink(filePath);
        deletedCount++;
        console.log(`Deleted old file: ${file}`);
      }
    }

    if (deletedCount > 0) {
      console.log(`Cleanup completed: ${deletedCount} files deleted`);
    } else {
      console.log('Cleanup completed: No old files to delete');
    }
  } catch (error) {
    console.error('Cleanup error:', error);
  }
}
