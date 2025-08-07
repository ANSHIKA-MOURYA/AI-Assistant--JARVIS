const apiKey = "b0e8340b38b86b3ae80b86f93ea20150"; 

export async function getWeather(city = "Delhi") {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    if (data.main) {
      return `The current temperature in ${city} is ${data.main.temp}°C with ${data.weather[0].description}.`;
    } else {
      return `Sorry, I couldn't find weather info for ${city}.`;
    }
  } catch (error) {
    return "Error fetching weather data.";
  }
}
