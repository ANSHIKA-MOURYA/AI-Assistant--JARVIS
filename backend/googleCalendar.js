// services/googleCalendar.js
import { google } from 'googleapis';
import oauth2Client from './services/googleAuth.js';

// Add an event to Google Calendar
export const addEventToCalendar = async ({ summary, description, startTime, endTime }) => {
   try {
    // Convert times to ISO format
    const startDateTime = new Date(`${date}T${startTime}:00`).toISOString();
const endDateTime = new Date(`${date}T${endTime}:00`).toISOString();

    const response = await axios.post("http://localhost:5000/calendar/add", {
  summary,
  description,
  start: startDateTime, 
  end: endDateTime
});


    console.log("Event created:", response.data);
    speak("Event has been successfully added to your calendar.");

  } catch (error) {
    console.error("Failed to add event:", error);
    speak("Failed to create the event.");
  }
};


// List upcoming events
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





