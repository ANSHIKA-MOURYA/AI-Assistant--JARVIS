import { readOut } from './utils.js';
import { handleCommands } from './commands.js';

export  function setupRecognition() {
    const startBtn = document.getElementById('start-btn');
    const output = document.getElementById('output');

    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    startBtn.addEventListener('click', () => {
        recognition.start();
        output.textContent = "Listening...";
    });

    recognition.onstart = () => {
        output.textContent = "Listening...";
        console.log("Listening...");
    };

    recognition.onresult = async (event) => {
        let current = event.resultIndex;
        const transcript = event.results[current][0].transcript;
        output.textContent = `Anshika said: ${transcript}`;
        console.log("Anshika said:", transcript);

       await handleCommands(transcript); 
    };

    recognition.onerror = (event) => {
        output.textContent = 'Error in recognition: ' + event.error;
    };
}
