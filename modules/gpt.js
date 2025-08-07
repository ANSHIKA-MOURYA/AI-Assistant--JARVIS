// frontend/gpt.js
//import axios from 'axios';

let followUpMode = true;
let lastFollowUpPrompt = "";

export async function sendToGpt(userInput) {
  try {
    const response = await axios.post('http://localhost:5000/gpt', {
      prompt: userInput
    });

    const gptResponse = response.data.answer;
    const followUpSuggestion = response.data.followUp;

    lastFollowUpPrompt = followUpSuggestion;

    return {
      answer: gptResponse,
      followUp: followUpSuggestion,
    };
  } catch (err) {
    console.error("Error talking to GPT:", err);
    return { answer: "Error talking to GPT.", followUp: null };
  }
}

export function shouldFollowUp() {
  return followUpMode;
}

export function setFollowUpMode(state) {
  followUpMode = state;
}

export function getLastFollowUpPrompt() {
  return lastFollowUpPrompt;
}
