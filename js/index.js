const form = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResults");
const forecastBtn = document.getElementById("getForecast");
const forecastResult = document.getElementById("forecastResults");

const API_KEY = "e5d4f57f7c369b1ec07fa356d59ceb92";



/*  TEMPERATURE AND HUMIDITY*/



form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();

  if (!city) {
    weatherResult.innerHTML = '<p>Enter A City Name Please</p>';
    return;
  }

  try{
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=imperial`
    );

    if(!response.ok) {
      throw Error('City Not Found');
    }

    const data = await response.json();

    weatherResult.innerHTML = `
    <h2>${data.name}, ${data.sys.country}</h2>
    <div class='results'>
      <div class='weatherResult'>
        <p>Temperature: ${data.main.temp}°F</p>
      </div>
      <div class='weatherResult'>
        <p>Humidity: ${data.main.humidity}%</p>
      </div>
    </div>
    `

  } catch (error) {
    weatherResult.innerHTML = `<p>Error: ${error.message}</p>`
  }
})


/*  5 DAY FORECAST */

forecastBtn.addEventListener("click", async () => {
  const city = cityInput.value.trim();
  
  if (!city) {
    weatherResult.innerHTML = '<p>Enter A City Name Please</p>';
    return;
  }

  try {
    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=imperial`
    );

    if (!response.ok) throw Error('Forecast Data Not Found');

    const data = await response.json();
    displayForecast(data);

  } catch (error) {
    forecastResult.innerHTML = `<p>Error: ${error.message}</p>`;
  }
});

function displayForecast(data) {
  forecastResult.innerHTML = "<h3>5-Day Forecast</h3>";
  
  // Filter for one reading per day (every 8th item in the 40-item list)
  const dailyData = data.list.filter((item, index) => index % 8 === 0);

  dailyData.forEach(day => {
    const date = new Date(day.dt * 1000).toLocaleDateString();
    forecastResult.innerHTML += `
      <div class="forecast-item">
        <p><strong>${date}</strong>: ${day.main.temp}°F - ${day.weather[0].description}</p>
      </div>
    `;
  });
} 