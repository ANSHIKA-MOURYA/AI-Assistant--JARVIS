export async function addEventToCalendar({ summary, description, startTime, endTime }) {
  try {
    const response = await axios.post('http://localhost:5000/calendar/add', {
      summary,
      description,
      startTime,
      endTime,
    });

    return response.data;
  } catch (error) {
    console.error('Failed to add event:', error);
    return { error: 'Failed to add event to calendar.' };
  }
}
