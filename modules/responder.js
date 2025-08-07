import { readOut } from './utils.js';

let jarvisVoice = null;

export function initVoices() {
    window.speechSynthesis.onvoiceschanged = () => {
        const voices = speechSynthesis.getVoices();
        jarvisVoice = voices.find(v =>
            v.name.toLowerCase().includes("male") ||
            v.name.toLowerCase().includes("david") ||
            (v.name.toLowerCase().includes("english") && v.name.toLowerCase().includes("uk"))
        ) || voices.find(v => v.lang === 'en-US') || voices[0];

         readOut("Welcome Anshika, how can I assist you today?", jarvisVoice);
    };
}

export function getJarvisVoice() {
    return jarvisVoice;
}
