import { getJarvisVoice } from './responder.js';

export function readOut(message, voiceOverride = null) {
    const speech = new SpeechSynthesisUtterance(message);
    const voice = voiceOverride || getJarvisVoice();

    if (voice) speech.voice = voice;
    speech.lang = 'en-US';
    speech.rate = 1;
    speech.pitch = 1;
    speech.volume = 1;

    speechSynthesis.speak(speech);
    console.log("Jarvis said:", message);
}

export function convertTo24HourFormat(timeStr) {
  const match = timeStr.match(/(\d{1,2}):?(\d{0,2})\s*(a\.m\.|p\.m\.)/i);
  if (!match) return null;

  let hours = parseInt(match[1]);
  let minutes = match[2] ? parseInt(match[2]) : 0;
  const period = match[3].toLowerCase();

  if (period === "p.m." && hours < 12) hours += 12;
  if (period === "a.m." && hours === 12) hours = 0;

  // Pad with 0 if needed
  const hh = hours.toString().padStart(2, "0");
  const mm = minutes.toString().padStart(2, "0");
  return `${hh}:${mm}`;
}
