import { hourCard } from "./cards";
import { unit } from "./globalVariable";
import rain from "./media/logos/rainy.svg";
import wind from "./media/logos/wind.svg";
import hot from "./media/logos/hot.svg";

export function hourlyForecastCard(data) {
    const hourForecast = document.createElement("div");
    hourForecast.classList.add("hour-forecast");
    const firstDayHourArr = data.forecast.forecastday[0].hour;
    const secondDayHourArr = data.forecast.forecastday[1].hour;
    const currentTime = data.location.localtime.slice(11,13)*1;
    let totalHour = 0;
    while (totalHour < 23 - currentTime) {
        let currHour = firstDayHourArr[currentTime + 1 + totalHour];
        let info = {
            title: "Today",
            time: currHour.time.slice(11),
            icon: currHour.condition.icon,
            value: currHour.condition.text,
            temp: {
                url: hot,
                value: (unit === "celcius") ? currHour.temp_c : currHour.temp_f
            },
            rain: {
                url: rain,
                value: currHour.chance_of_rain + "%"
            },
            wind: {
                url: wind,
                value: unit === "celcius"? currHour.wind_kph: currHour.wind_mph
            }
        }
        hourForecast.appendChild(hourCard(info));
        totalHour++;
    }
    let i = 0;
    while (totalHour < 24) {
        let info = {
            title: "Tomorrow",
            time: secondDayHourArr[i].time.slice(11),
            icon: secondDayHourArr[i].condition.icon,
            value: secondDayHourArr[i].condition.text,
            temp: {
                url: hot,
                value: (unit === "celcius") ? secondDayHourArr[i].temp_c : secondDayHourArr[i].temp_f
            },
            rain: {
                url: rain,
                value: secondDayHourArr[i].chance_of_rain + "%"
            },
            wind: {
                url: wind,
                value: unit === "celcius"? secondDayHourArr[i].wind_kph: secondDayHourArr[i].wind_mph
            }
        }
        hourForecast.appendChild(hourCard(info));
        totalHour++;
        i++;
    }
    return hourForecast;
}