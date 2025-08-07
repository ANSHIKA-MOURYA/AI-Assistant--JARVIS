// Updated: backend/gpt.js using Groq API
import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
const GROQ_MODEL = "llama3-70b-8192";
const API_KEY = process.env.OPENAI_API_KEY; 

export async function fetchGptResponse(prompt) {
  try {
    const messages = [
      {
        role: "system",
        content: "You're a helpful assistant. After answering the question, always suggest a follow-up using the prefix 'Follow-up:'"
      },
      {
        role: "user",
        content: prompt
      }
    ];

    const response = await axios.post(GROQ_API_URL, {
      model: GROQ_MODEL,
      messages: messages,
      temperature: 0.7
    }, {
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Content-Type": "application/json"
      }
    });

    const fullText = response.data.choices[0].message.content;

    let mainAnswer = fullText;
    let followUp = null;

    const followUpIndex = fullText.indexOf("Follow-up:");
    if (followUpIndex !== -1) {
      mainAnswer = fullText.slice(0, followUpIndex).trim();
      followUp = fullText.slice(followUpIndex + 10).trim();
    }

    return { answer: mainAnswer, followUp };
  } catch (error) {
    console.error("Groq GPT Error:", error.response?.data || error.message);
    throw new Error("Groq GPT API failed");
  }
}
