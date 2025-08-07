import { google } from 'googleapis';
import oauth2Client from './googleAuth.js';

export const addEventToCalendar = async ({ summary, description, startTime, endTime }) => {
  const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

  const response = await calendar.events.insert({
    calendarId: 'primary',
    requestBody: {
      summary,
      description,
      start: { dateTime: startTime },
      end: { dateTime: endTime },
    },
  });

  return {
    eventLink: response.data.htmlLink,
    eventId: response.data.id,
  };
};

export const listUpcomingEvents = async () => {
  const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

  const response = await calendar.events.list({
    calendarId: 'primary',
    maxResults: 10,
    singleEvents: true,
    orderBy: 'startTime',
  });

  return response.data.items;
};
