import { setupRecognition } from './modules/recognizer.js';
import { initVoices } from './modules/responder.js';

window.addEventListener('DOMContentLoaded', () => {
    initVoices();
    setupRecognition();
});
