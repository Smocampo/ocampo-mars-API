const form = document.getElementById("weatherForm");
const cityInput = document.getElementById("cityInput");
const weatherResult = document.getElementById("weatherResults");

const API_KEY = "e5d4f57f7c369b1ec07fa356d59ceb92";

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