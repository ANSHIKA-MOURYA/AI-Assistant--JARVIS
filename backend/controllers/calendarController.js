import oauth2Client from '../services/googleAuth.js';
import { addEventToCalendar, listUpcomingEvents } from '../services/googleCalendar.js';

export const googleAuth = (req, res) => {
  const authUrl = oauth2Client.generateAuthUrl({
    access_type: 'offline',
    prompt: 'consent',
    scope: ['https://www.googleapis.com/auth/calendar'],
  });
  res.send({ url: authUrl });
};

export const oauth2Callback = async (req, res) => {
  const code = req.query.code;

  try {
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);

    const refreshToken = tokens.refresh_token;
    if (refreshToken) {
      process.env.GOOGLE_REFRESH_TOKEN = refreshToken;
      console.log("Refresh Token Saved:", refreshToken);
      res.send("Authorization successful. Refresh token saved.");
    } else {
      res.send("No refresh token returned. You may have already authorized.");
    }
  } catch (error) {
    console.error("OAuth Callback Error:", error);
    res.status(500).send("Failed to retrieve token.");
  }
};

export const addEvent = async (req, res) => {
  try {
    const event = await addEventToCalendar(req.body);
    res.status(200).json({ message: 'Event created', ...event });
  } catch (err) {
    console.error("Calendar Error:", err);
    res.status(500).json({ message: "Failed to create event", error: err.message });
  }
};

export const listEvents = async (req, res) => {
  try {
    const events = await listUpcomingEvents();
    res.status(200).json({ events });
  } catch (error) {
    console.error("List Events Error:", error);
    res.status(500).json({ message: "Failed to fetch events", error: error.message });
  }
};
