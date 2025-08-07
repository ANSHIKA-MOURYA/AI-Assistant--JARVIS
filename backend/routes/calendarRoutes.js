import express from 'express';
import {
  addEvent,
  googleAuth,
  oauth2Callback,
  listEvents
} from '../controllers/calendarController.js';

const router = express.Router();

router.get('/auth', googleAuth);
router.get('/oauth2callback', oauth2Callback);
router.post('/add', addEvent);
router.get('/list', listEvents);

export default router;
