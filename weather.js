const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&appid=d1785f2c61206bf947ac156d8cb63f33&q=";
let searchBox = document.querySelector(".search");
let searchBtn = document.querySelector(".searchbtn");
let weatherIcon = document.querySelector(".weatherIcon img");

function isEmpty() {
  if (searchBox.value == "") {
    return true;
  }
  return false;
}

async function checkWeather(city) {
  const response = await fetch(apiUrl + city);
  let data = await response.json();

  console.log(data);

  if (!isEmpty()) {
    if (response.status == 404) {
      document.querySelector(".error p").style.display = "block";
      document.querySelector(".weather").style.display = "none";
    } else {
      document.querySelector(".error p").style.display = "none";
      document.querySelector(".weather").style.display = "block";
      document.querySelector(".city h2").innerHTML = data.name;
      document.querySelector(".temp h1").innerHTML =
        Math.round(data.main.temp) + "°c";
      document.querySelector(".humidityValue").innerHTML =
        data.main.humidity + "%";
      document.querySelector(".windValue").innerHTML =
        data.wind.speed + " km/h";

      if (data.weather[0].main == "Clear") {
        weatherIcon.src = "images/sun.png";
      } else if (data.weather[0].main == "Clouds") {
        weatherIcon.src = "images/cloudy.png";
      } else if (data.weather[0].main == "Rain") {
        weatherIcon.src = "images/rain.png";
      } else if (data.weather[0].main == "Snow") {
        weatherIcon.src = "snow.png";
      } else if (data.weather[0].main == "Drizzle") {
        weatherIcon.src = "images/drizzle.png";
      } else if (data.weather[0].main == "Thunderstorm") {
        weatherIcon.src = "images/thunder.png";
      } else if (data.weather[0].main == "Mist") {
        weatherIcon.src = "images/mist.png";
      } else if (data.weather[0].main == "Haze") {
        weatherIcon.src = "images/haze.png";
      }
    }
  } else {
    alert("Input field empty");
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(searchBox.value);
});
searchBox.addEventListener("keypress", (e) => {
  if (e.keyCode == 13) checkWeather(searchBox.value);
});
