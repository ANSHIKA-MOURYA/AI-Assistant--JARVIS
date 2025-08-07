// frontend/screenshot.js
export async function captureScreenshot() {
  try {
    const response = await axios.get('http://localhost:5000/screenshot/take');
    return response.data.message;
  } catch (error) {
    console.error("Screenshot failed:", error);
    return "Failed to capture screenshot.";
  }
}


export async function recordScreen(duration = 10) {
  try {
    const response = await fetch("http://localhost:5000/screen/record", {
      method: "POST", 
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ duration })
    });

    if (!response.ok) {
      throw new Error(`Server responded with status ${response.status}`);
    }

    const data = await response.json();
    return data.message || `Screen recorded for ${duration} seconds.`;
  } catch (error) {
    console.error("Screen recording failed:", error);
    return "Failed to record screen.";
  }
}
