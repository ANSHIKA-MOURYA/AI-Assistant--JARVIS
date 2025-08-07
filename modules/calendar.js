
export function getCurrentDate() {
    const now = new Date();
    
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return `Today is ${now.toLocaleDateString('en-US', options)}.`;
  }
  