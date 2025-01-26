import { currentWeatherCard } from "./currentWeather";
import { hourlyForecastCard } from "./hourlyForecast";
import { dayForecastCard } from "./dayForecast";
import { getForecast } from "./wheatherInfo";
import { unit, toggleUnit } from "./globalVariable";
import "./styles.css"
updateCurrent("patna");

function updater(forecast) {
        const card = currentWeatherCard(forecast);
        const parentCurrentWeather = document.getElementById("parent-current-weather");
        parentCurrentWeather.textContent = "";

        const currentCard = document.createElement("div");
        currentCard.classList.add("current-weather-card");
        if (forecast.current.is_day) {
            currentCard.classList.add("day");
        } else {
            currentCard.classList.add("night");
        }
        currentCard.appendChild(card.mainWeather);
        if (card.otherWeather.classList.contains("other-weather")) {
            parentCurrentWeather.appendChild(card.otherWeather);
        } else {
            currentCard.appendChild(card.otherWeather);
        }

        const parentHourlyForecast = document.getElementById("parent-hourly-forecast");
        parentHourlyForecast.textContent = "";
        const hourheading = document.createElement("h1");
        hourheading.textContent = "Next Hours";
        hourheading.classList.add("h2-heading");
        parentHourlyForecast.appendChild(hourheading);
        const parentDailyForecast = document.getElementById("parent-daily-forecast");
        parentDailyForecast.textContent = "";
        const dayheading = document.createElement("h1");
        dayheading.textContent = "Next Days"
        dayheading.classList.add("h1-heading");
        parentDailyForecast.appendChild(dayheading);
        parentCurrentWeather.appendChild(currentCard);
        parentHourlyForecast.appendChild(hourlyForecastCard(forecast));
        parentDailyForecast.appendChild(dayForecastCard(forecast));

}
let d;
function updateCurrent(city) {
    
    getForecast(city).then(data => {
        d = data;
        updater(data);
    }).catch(err => console.log(err));
}

const toggle = document.getElementById("toggle-unit");
toggle.addEventListener('click', () => {
    toggleUnit();
    console.log(unit);
    updater(d);
});

const searchButton = document.getElementById("search-button");
searchButton.addEventListener('click', () => {
    console.log(document.getElementById("search").value);
    updateCurrent(document.getElementById("search").value)
}
);