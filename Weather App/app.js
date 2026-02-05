const btn = document.getElementById("btn");
const input = document.getElementById("user-input");
let city;
const apiKey = "bdec8d71c12731681b4bd059f6541319";

btn.addEventListener("click", async () => {
  try {
    city = input.value;
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=`;

    const response = await fetch(apiUrl + apiKey);

    if (!response.ok) throw new Error("Bad request");
    const data = await response.json();

    console.log(data);

    showData(data);
  } catch (error) {
    console.log("ERRRORRR" + error);
  }
});

const showData = (data) => {
  const h1 = document.querySelector("h1");
  h1.textContent = data.name;

  const h2 = document.querySelector("h2");
  h2.textContent = (data.main.temp - 273.15).toFixed(0) + "°C";

  const wind = document.getElementById("w");
  const humidity = document.getElementById("h");
  const description = document.getElementById("d");

  wind.textContent = `Wind: ${data.wind.speed} km/h`;
  humidity.textContent = `Humidity: ${data.main.humidity}%`;
  description.textContent = `Description: ${data.weather[0].description}`;
};
