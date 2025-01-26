import { unit } from "./globalVariable";
import { dayCard } from "./cards";
import rain from "./media/logos/rainy.svg";

export function dayForecastCard(data) {
    const dayForecast = document.createElement("div");
    dayForecast.classList.add("days")
    dayForecast.classList.add("day-forecast");
    for (let i = 1; i < 4; i++) {
        let currDay = data.forecast.forecastday[i];
        let info = {
            time: new Date(currDay.date).toDateString(),
            icon: currDay.day.condition.icon,
            title: currDay.day.condition.text,
            otherInfo: {
                lowTemp: unit === "celcius" ? currDay.day.mintemp_c : currDay.day.mintemp_f,
                highTemp: unit === "celcius" ? currDay.day.maxtemp_c : currDay.day.maxtemp_f,
                rain: {
                    url: rain,
                    value: currDay.day.daily_chance_of_rain + "%"
                }
            }
        }
        dayForecast.appendChild(dayCard(info));
    }
    return dayForecast;
}