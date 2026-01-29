// Grabbing Elements & The Click Event

const cityInput = document.getElementById('cityInput');
const getWeatherBtn = document.getElementById('getWeatherBtn');
const statusMessage = document.getElementById('statusMessage');
const weatherResults = document.getElementById('weatherResults');

// 2. We also need the spans where the weather data will go
const tempSpan = document.getElementById('temp');
const windSpan = document.getElementById('wind');
const descriptionSpan = document.getElementById('description');

// 3. Define what happens when the button is clicked
// SETTING UP THE CLICK EVENT
// We use .addEventListener so we can attach multiple behaviors if needed.
// 'async' is used because we will be 'awaiting' data from a server.
getWeatherBtn.addEventListener('click', async () => {
  // A. Grab the current text from the input box (trim whitespace)
  const cityName = cityInput.value.trim();
  // B. VALIDATION: Check if the user left the box empty
  if (cityName === '') {
    statusMessage.textContent = 'Please enter a city name first!';
    return; // 'return' kills the function early so we don't fetch nothing
    } else {
      // C. UI UPDATE: Show the user that the app is working
    statusMessage.textContent = 'Fetching weather data...';
  }

// Clear any old data from previous searches
tempSpan.textContent = '';
windSpan.textContent = '';
descriptionSpan.textContent = '';

// 3. STARTING THE API CALL (The "Try" block)
// 'fetch' sends a request to the URL.
// We use backticks `` and ${} (Template Strings) to insert the city name into the URL.
try {
  const response = await fetch(`https://goweather.herokuapp.com/weather/${encodeURIComponent(cityName)}`);  
  // Check if the server actually found the city (status code 200)
  // If the server says 404 (Not Found), we jump to the 'catch' block.
  if (!response.ok) {
    throw new Error('City not found');
  }

  // 'response.json()' takes the raw data and turns it into a JavaScript Object we can read.
  // We must 'await' this too because converting data takes a tiny bit of time.
  const weatherData = await response.json();

  // D. SUCCESS: If we got here, we have the data!

  statusMessage.textContent = "Success!";

  // Fill our spans with the data from the 'data' object
  // Note: The property names (temperature, wind, description) come from the API itself.

  tempSpan.textContent = weatherData.temperature;
  windSpan.textContent = weatherData.wind;
  descriptionSpan.textContent = weatherData.description;

} catch (error) {
  // E. ERROR HANDLING: This block runs if the fetch fails or the internet is out.
  statusMessage.textContent = `Error fetching weather data: ${error.message}`;
  console.error('Error fetching weather data:', error);
}
});