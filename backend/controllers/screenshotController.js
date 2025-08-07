// backend/controllers/screenshotController.js
import { takeScreenshot, startScreenRecording } from '../utils/screenshot.js';

export const handleScreenshot = async (req, res) => {
  const result = await takeScreenshot();
  if (result.success) {
    res.status(200).json({ message: "Screenshot taken!", filePath: result.path });
  } else {
    res.status(500).json({ message: "Failed to take screenshot", error: result.error });
  }
};

export const recordScreen = async(req, res) =>{
    try{
        const {duration} = req.body;
        const result = await startScreenRecording(duration || 20);
        res.json({message: "Screen recording started!", filePath: result.path });
    }
    catch(error){
        console.error("Screen recording error:", error);
        res.status(500).json({ message: "Failed to start screen recording", error: error.message });
    }
}
