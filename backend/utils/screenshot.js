import screenshot from 'screenshot-desktop';
import fs from 'fs';
import path from 'path';
import ffmpeg from 'fluent-ffmpeg';

// 📁 Ensure 'screens' folder exists
const ensureDir = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath);
  }
};

// 📸 Take Screenshot
export const takeScreenshot = async () => {
  try {
    const screenshotDir = path.join('screens');
    ensureDir(screenshotDir);

    const filePath = path.join(screenshotDir, `screenshot-${Date.now()}.jpg`);
    await screenshot({ filename: filePath });

    return { success: true, path: filePath };
  } catch (error) {
    console.error("🛑 Screenshot Error:", error);
    return { success: false, error: error.message };
  }
};

// 🎥 Start Screen Recording
export const startScreenRecording = (duration = 10) => {
  return new Promise((resolve, reject) => {
    try {
      const recordingsDir = path.join('screens');
      ensureDir(recordingsDir);

      const outputPath = path.join(recordingsDir, `recording-${Date.now()}.mp4`);

      ffmpeg()
        .input('desktop') // for Linux, update below based on OS
        .inputFormat('gdigrab')
        .duration(duration)
        .outputOptions('-framerate', '25')
        .output(outputPath)
        .on('end', () => {
          console.log(' Screen recording saved at:', outputPath);
          resolve({ success: true, path: outputPath });
        })
        .on('error', (err) => {
          console.error(' FFmpeg Error:', err.message);
          reject({ success: false, error: err.message });
        })
        .run();
    } catch (err) {
      reject({ success: false, error: err.message });
    }
  });
};
