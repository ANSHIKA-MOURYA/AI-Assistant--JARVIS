// backend/routes/screenshotRoutes.js
import express from 'express';
import { handleScreenshot , recordScreen} from '../controllers/screenshotController.js';

const router = express.Router();

router.get('/take', handleScreenshot);
router.post('/record', recordScreen);

export default router;
