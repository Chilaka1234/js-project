const API_KEY = "a4928fdc4e753da68cbcbbe15a8a8652";

const form = document.getElementById("travelForm");

const destinationInput = document.getElementById("destination");
const startDateInput = document.getElementById("startDate");
const endDateInput = document.getElementById("endDate");

const destinationError = document.getElementById("destinationError");
const startDateError = document.getElementById("startDateError");
const endDateError = document.getElementById("endDateError");

const weatherForecast = document.getElementById("weatherForecast");
const packingList = document.getElementById("packingList");

const output = document.getElementById("output");
const clearBtn = document.getElementById("clearBtn");

const baseItems = [
  "Passport / ID",
  "Phone Charger",
  "Travel Tickets",
  "Toiletries",
  "Medicines",
  "Comfortable Clothes"
];

function validateInputs(){

  let isValid = true;

  destinationError.textContent = "";
  startDateError.textContent = "";
  endDateError.textContent = "";

  const destination = destinationInput.value.trim();
  const startDate = startDateInput.value;
  const endDate = endDateInput.value;

  const today = new Date();
  today.setHours(0,0,0,0);

  if(destination === ""){
    destinationError.textContent = "Destination is required";
    isValid = false;
  }

  if(startDate === ""){
    startDateError.textContent = "Start Date is required";
    isValid = false;
  }
  else if(new Date(startDate) < today){
    startDateError.textContent = "Start date cannot be in the past";
    isValid = false;
  }

  if(endDate === ""){
    endDateError.textContent = "End Date is required";
    isValid = false;
  }
  else if(new Date(endDate) < new Date(startDate)){
    endDateError.textContent = "End Date must be after Start Date";
    isValid = false;
  }

  return isValid;
}

function getWeather(destination){

  const url =
  `https://api.weatherstack.com/current?access_key=${API_KEY}&query=${destination}`;

  weatherForecast.innerHTML = "<p>Loading weather data...</p>";

  output.classList.remove("hidden");

  fetch(url)
    .then(response => response.json())
    .then(data => {

      if(data.error || !data.current){
        throw new Error("Invalid location");
      }

      displayWeather(data);
      generatePackingList(data);

    })
    .catch(error => {

      weatherForecast.innerHTML =
      `<p class="error">${error.message}</p>`;

      packingList.innerHTML = "";

    });

}

function displayWeather(data){

  const current = data.current;
  const location = data.location;

  weatherForecast.innerHTML = `
    <p><strong>Location:</strong>
    ${location.name}, ${location.country}</p>

    <p><strong>Temperature:</strong>
    ${current.temperature}°C</p>

    <p><strong>Condition:</strong>
    ${current.weather_descriptions[0]}</p>

    <p><strong>Humidity:</strong>
    ${current.humidity}%</p>

    <p><strong>Wind Speed:</strong>
    ${current.wind_speed} km/h</p>
  `;
}

function generatePackingList(data){

  const temp = data.current.temperature;

  const condition =
  data.current.weather_descriptions[0].toLowerCase();

  let items = [...baseItems];

  if(temp >= 28){

    items.push(
      "Sunglasses",
      "Sunscreen",
      "Hat",
      "Light Cotton Clothes"
    );

  }
  else if(temp <= 12){

    items.push(
      "Jacket",
      "Sweater",
      "Thermal Wear",
      "Gloves"
    );

  }
  else{

    items.push(
      "Light Jacket",
      "Jeans",
      "Walking Shoes"
    );

  }

  if(
    condition.includes("rain") ||
    condition.includes("drizzle")
  ){

    items.push(
      "Umbrella",
      "Raincoat",
      "Waterproof Shoes"
    );

  }

  if(condition.includes("snow")){

    items.push(
      "Snow Boots",
      "Heavy Coat"
    );

  }

  packingList.innerHTML = "";

  items.forEach(item => {

    const li = document.createElement("li");

    li.textContent = item;

    packingList.appendChild(li);

  });

}

form.addEventListener("submit", function(event){

  event.preventDefault();

  if(validateInputs()){

    getWeather(destinationInput.value);

  }
  else{

    output.classList.add("hidden");

  }

});

clearBtn.addEventListener("click", () => {

  form.reset();

  destinationError.textContent = "";
  startDateError.textContent = "";
  endDateError.textContent = "";

  weatherForecast.innerHTML = "";
  packingList.innerHTML = "";

  output.classList.add("hidden");

});