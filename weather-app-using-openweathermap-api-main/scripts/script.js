const cityInput = document.getElementById("searchCity");
const cityInputMobile = document.getElementById("mobileSearchCity");

const API_KEY = "b1fd6e14799699504191b6bdbcadfc35";

const backgroundsList = [
  "day1.jpg",
  "day2.jpg",
  "day3.jpg",
  "day4.jpg",
  "day5.jpg",
  "cloudy1.jpg",
  "cloudy2.jpg",
  "cloudy3.jpg",
  "cloudy4.jpg",
  "cloudy5.jpg",
];

const randomBackground =
  backgroundsList[Math.floor(Math.random() * backgroundsList.length)];

document.body.style.background = `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),
   url('media/${randomBackground}')`;

document.body.style.backgroundSize = "cover";
document.body.style.backgroundRepeat = "no-repeat";
document.body.style.backgroundAttachment = "fixed";

// Desktop Search

cityInput.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    const city = cityInput.value.trim();

    if (city !== "") {
      getWeather(city);
    }
  }
});

// Mobile Search

cityInputMobile.addEventListener("keyup", function (event) {
  if (event.key === "Enter") {
    const city = cityInputMobile.value.trim();

    if (city !== "") {
      getWeather(city);
    }
  }
});

// Main Weather Function

async function getWeather(city) {
  try {
    const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const forecastUrl = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`;

    // Loader

    document.getElementById("locationName").innerHTML = "Loading...";

    document.getElementById("temperatureValue").innerHTML = "";

    document.getElementById("weatherType").innerHTML = "";

    // Weather Fetch

    const weatherResponse = await fetch(weatherUrl);

    const weatherData = await weatherResponse.json();

    if (weatherData.cod != 200) {
      document.getElementById("locationName").innerHTML = "City Not Found";

      return;
    }

    // Main Weather Data

    document.getElementById("locationName").innerHTML = weatherData.name;

    document.getElementById("temperatureValue").innerHTML =
      `${Math.round(weatherData.main.temp)}<sup>o</sup>C`;

    document.getElementById("weatherType").innerHTML =
      weatherData.weather[0].description;

    // Additional Details

    document.getElementById("realFeelAdditionalValue").innerHTML =
      `${Math.round(weatherData.main.feels_like)}°C`;

    document.getElementById("humidityAdditionalValue").innerHTML =
      `${weatherData.main.humidity}%`;

    document.getElementById("maxTemperatureAdditionalValue").innerHTML =
      `${Math.round(weatherData.main.temp_max)}°C`;

    document.getElementById("minTemperatureAdditionalValue").innerHTML =
      `${Math.round(weatherData.main.temp_min)}°C`;

    document.getElementById("windSpeedAdditionalValue").innerHTML =
      `${weatherData.wind.speed} km/h`;

    document.getElementById("visibilityAdditionalValue").innerHTML =
      `${weatherData.visibility / 1000} km`;

    document.getElementById("pressureAdditionalValue").innerHTML =
      `${weatherData.main.pressure} hPa`;

    // Forecast Fetch

    const forecastResponse = await fetch(forecastUrl);

    const forecastData = await forecastResponse.json();

    const forecastContainer = document.getElementById("forecast-container");

    forecastContainer.innerHTML = "";

    const dailyForecasts = {};

    forecastData.list.forEach((entry) => {
      const date = new Date(entry.dt * 1000).toLocaleDateString("en-US", {
        weekday: "short",
        day: "numeric",
      });

      if (!dailyForecasts[date]) {
        dailyForecasts[date] = {
          date,
          icon: `https://openweathermap.org/img/w/${entry.weather[0].icon}.png`,
          maxTemp: entry.main.temp_max,
          minTemp: entry.main.temp_min,
          weatherType: entry.weather[0].main,
        };
      }
    });

    Object.values(dailyForecasts)
      .slice(0, 5)
      .forEach((day) => {
        const forecastCard = document.createElement("div");

        forecastCard.classList.add("daily-forecast-card");

        forecastCard.innerHTML = `
          <p class="daily-forecast-date">
            ${day.date}
          </p>

          <div class="daily-forecast-logo">
            <img class="imgs-as-icons" src="${day.icon}">
          </div>

          <div class="max-min-temperature-daily-forecast">

            <span class="max-daily-forecast">
              ${Math.round(day.maxTemp)}°C
            </span>

            <span class="min-daily-forecast">
              ${Math.round(day.minTemp)}°C
            </span>

          </div>

          <p class="weather-type-daily-forecast">
            ${day.weatherType}
          </p>
        `;

        forecastContainer.appendChild(forecastCard);
      });
  } catch (error) {
    console.error("Weather Error:", error);

    document.getElementById("locationName").innerHTML = "Something went wrong";
  }
}

// Reset Button

document.getElementById("resetBtn").addEventListener("click", function (event) {
  event.preventDefault();

  document.getElementById("searchCity").value = "";
  document.getElementById("mobileSearchCity").value = "";

  document.getElementById("locationName").innerHTML =
    "Welcome to SkyCast Weather Dashboard";

  document.getElementById("temperatureValue").innerHTML = "";

  document.getElementById("weatherType").innerHTML = "";

  document.getElementById("realFeelAdditionalValue").innerHTML = "-";
  document.getElementById("humidityAdditionalValue").innerHTML = "-";
  document.getElementById("maxTemperatureAdditionalValue").innerHTML = "-";
  document.getElementById("minTemperatureAdditionalValue").innerHTML = "-";
  document.getElementById("windSpeedAdditionalValue").innerHTML = "-";
  document.getElementById("visibilityAdditionalValue").innerHTML = "-";
  document.getElementById("pressureAdditionalValue").innerHTML = "-";

  document.getElementById("forecast-container").innerHTML = "";
});
