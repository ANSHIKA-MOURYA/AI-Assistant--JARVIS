import { readOut } from './utils.js';
import { getWeather } from "./weather.js";
import { getCurrentDate } from "./calendar.js";
import { sendToGpt, shouldFollowUp, setFollowUpMode, getLastFollowUpPrompt } from './gpt.js';
import { addEventToCalendar } from './googleCalendar.js';
import {convertTo24HourFormat} from './utils.js';
import { captureScreenshot , recordScreen} from './screenshot.js';


export async function handleCommands(transcript) {
    const cmd = transcript.toLowerCase();


//! ********folder opening commands from local system******
    const folderMap = {
        "downloads": "C:\\Users\\lenovo\\Downloads",
        "documents": "C:\\Users\\lenovo\\E:\\Anshika\\Documents",
        "music": "E:\\Anshika\\Music",
        "pictures": "C:\\Users\\lenovo\\Pictures",
        "videos": "C:\\Users\\lenovo\\Videos",
        "projects": "C:\\Users\\lenovo\\E:\\Anshika\\Projects", // Replace with your actual path
        "jarvis folder": "E:\\Anshika\\JARVIS" // Custom
      };
    
      for (const [key, folderPath] of Object.entries(folderMap)) {
        if (cmd.includes(`open ${key}`)) {
          readOut(`Opening your ${key} folder`);
          window.electronAPI.openFolder(folderPath);
          return;
        }
      }


 //! ****** weather commands**********
if (cmd.includes("weather") || cmd.includes("temperature") || cmd.includes("forecast")) {
    const city = extractCityFromCommand(cmd) || "Delhi";
    const response = await getWeather(city); 
    readOut(response);
}
//     else {
//     readOut("Please specify a city name.");
//   }

// defining  extractCityFromCommand
function extractCityFromCommand(cmd) {
  const words = cmd.split(" ");
  const index = words.indexOf("in"); 
  if (index !== -1 && index + 1 < words.length) {
    return words[index + 1];
  }
  return null;
}



//! ********calendra******** 
if (cmd.includes("date") || cmd.includes("day")) {
  console.log(" Date command triggered");
  const response = getCurrentDate();
  console.log("Date response:", response);
  readOut(response);
}


//! ********** browser commands**********
    if (cmd.includes("hi") || cmd.includes("hello")) {
        readOut("Hi Anshika, what should I do for you??");
    }

    if (cmd.includes("open chrome")) {
        readOut("Opening Google Chrome for you");
        window.open("https://www.google.com/chrome/");
    }

    if (cmd.includes("open youtube")) {
        readOut("Opening YouTube Anshika");
        window.open("https://www.youtube.com/");
    }

    if (cmd.includes("open my folder") || cmd.includes("open anshika folder")) {
        readOut("Opening your folder Anshika");
        alert("Folder opening not supported in browser! Use Electron.js for native file access.");
    }

    if (cmd.includes("lead code")) {
        readOut("Opening LeetCode");
        window.open("https://leetcode.com/");
    }

    if (cmd.includes("chatgpt")) {
        readOut("Opening ChatGPT");
        window.open("https://chat.openai.com/");
    }

    if (cmd.includes("search") && cmd.includes("google")) {
        const query = cmd.replace("search", "").replace("google", "").trim();
        if (query.length > 0) {
            readOut(`Searching Google for ${query}`);
            window.open(`https://www.google.com/search?q=${encodeURIComponent(query)}`, '_blank');
        } else {
            readOut("What should I search for?");
        }
    }

    if ((cmd.includes("search") && cmd.includes("youtube")) || cmd.includes("play")) {
        const query = cmd.replace("search", "").replace("youtube", "").replace("play", "").trim();
        if (query.length > 0) {
            readOut(`Searching YouTube for ${query}`);
            window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, '_blank');
        } else {
            readOut("What should I search for?");
        }
    }



//! **********gpt**********

else if(cmd.includes("what is the") || cmd.includes("explain")  || cmd.includes("tell me ") || cmd.includes("want to know") || cmd.includes("meaning") || cmd.includes("when") || cmd.includes("how") || cmd.includes("who") || cmd.includes("why") || cmd.includes("can you tell me") || cmd.includes("define") ) {
   const { answer, followUp } = await sendToGpt(cmd);
  readOut(answer);

  if (followUp) {
    setFollowUpMode(true); 
    readOut(`Anshika, would you like to know more about this?`);
  }
}

// Handle user's follow-up response
if (cmd === "yes" && shouldFollowUp()) {
  const followUpPrompt = getLastFollowUpPrompt();
  const { answer, followUp } = await sendToGpt(followUpPrompt);
  readOut(answer);

  if (followUp) {
    readOut(`Would you like to continue learning more, Anshika?`);
  } else {
    setFollowUpMode(false); 
  }
}

if (cmd === "no" && shouldFollowUp()) {
  setFollowUpMode(false);
  readOut("Alright Anshika, just let me know if you need anything else.");
}


//! **********task manager for for google calendar**********

else if (
  cmd.includes("schedule event") ||
  cmd.includes("add meeting") ||
  cmd.includes("add event")
) {
  try {
    const titleMatch = cmd.match(/named (.*?) from/i);
    const summary = titleMatch ? titleMatch[1].trim() : "Voice Scheduled Event";

    const descMatch = cmd.match(/with description (.*)/i);
    const description = descMatch ? descMatch[1].trim() : "Scheduled via voice command";

    const timeMatch = cmd.match(/from (.*?) to (.*?)( with|$)/i);
    let startTime, endTime;

    if (timeMatch && timeMatch[1] && timeMatch[2]) {
      const today = new Date().toISOString().split("T")[0];
      const fromTime24 = convertTo24HourFormat(timeMatch[1]);
      const toTime24 = convertTo24HourFormat(timeMatch[2]);

      startTime = new Date(`${today}T${fromTime24}:00`).toISOString();
      endTime = new Date(`${today}T${toTime24}:00`).toISOString();
    } else {
      const now = new Date();
      startTime = now.toISOString();
      endTime = new Date(now.getTime() + 30 * 60000).toISOString();
    }

    const response = await addEventToCalendar({ summary, description, startTime, endTime });

    if (response && response.eventLink) {
      readOut(`Event created successfully. View it on google calendar.`);
    } else {
      readOut("Failed to create the event.");
    }

  } catch (err) {
    console.error("Calendar Error:", err);
    readOut("Something went wrong while scheduling the event.");
  }

  return;
}

//! **********screenshot**********
else if (cmd.includes("take screenshot") || cmd.includes("capture screen")) {
  const message = await captureScreenshot();
  readOut(message);
  return;
}

//! **********screen record**********

else if (cmd.includes("record screen") || cmd.includes("start screen recording") || cmd.includes("start recording")) {
  console.log("Screen recording command triggered");
  const duration = parseInt(cmd.match(/record screen for (\d+)/)?.[1]) || 10;
  const message = await recordScreen(duration);
  readOut(message);
}



else{
readOut("Sorry Anshika, I didn't understand that command. Can you please repeat it?");
}

 }
