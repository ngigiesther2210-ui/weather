const API_KEY = "68f08d2c381a5103b31ac0ab7052d3f0";

// Elements
const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherDisplay = document.getElementById("weather-display");
const error = document.getElementById("error");
const loading = document.getElementById("loading");

// ------------------------
// Show error message
// ------------------------
function showError(message) {
  error.textContent = message;
  error.style.display = "block";
  weatherDisplay.style.display = "none";
  loading.style.display = "none";
}

// ------------------------
// Display weather data
// ------------------------
function displayWeather(data) {
  document.getElementById("city-name").textContent =
    `${data.name}, ${data.sys.country}`;

  document.getElementById("description").textContent =
    data.weather[0].description;

  document.getElementById("weather-icon").src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  document.getElementById("temperature").textContent =
    `${Math.round(data.main.temp)}°C`;

  document.getElementById("feels-like").textContent =
    `${Math.round(data.main.feels_like)}°C`;

  document.getElementById("humidity").textContent =
    `${data.main.humidity}%`;

  document.getElementById("wind").textContent =
    `${data.wind.speed} m/s`;

  error.style.display = "none";
  loading.style.display = "none";
  weatherDisplay.style.display = "block";
}

// ------------------------
// Fetch weather
// ------------------------
async function getWeather(city) {
  if (!city) {
    showError("Please enter a city name");
    return;
  }

  const apiUrl =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

  // Show loading
  loading.style.display = "block";
  weatherDisplay.style.display = "none";
  error.style.display = "none";

  try {
    const response = await fetch(apiUrl);

    if (response.status === 404) {
      showError("City not found. Please check the spelling.");
      return;
    }

    if (!response.ok) {
      showError("Failed to fetch weather data. Please try again.");
      return;
    }

    const data = await response.json();
    displayWeather(data);

  } catch (err) {
    showError("Network error. Please try again.");
  }
}

// ------------------------
// Event listeners
// ------------------------
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  getWeather(city);
});

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

// ------------------------
// Load default city
// ------------------------
getWeather("London");
