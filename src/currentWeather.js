 
import { unit } from "./globalVariable";
import { miniCard } from "./cards";
//import { cloud.svg, humid.svg } from "./media/logos"
import humidIcon from './media/logos/humid.svg';
import windIcon from './media/logos/wind.svg';
import sunnyIcon from './media/logos/sunny.svg';
import visibilityIcon from './media/logos/visibility.svg';
import cloudIcon from './media/logos/cloud.svg';
import sunriseIconpng from "./media/logos/sunrise.svg";
import sunsetIconpng from "./media/logos/sunset.svg";

export function currentWeatherCard(data) {
    const mainWeather = document.createElement("div");
    mainWeather.classList.add("main-weather");

    const otherWeather = document.createElement("div");
    otherWeather.classList.add("main-weather");
    otherWeather.setAttribute("id", "other-card")
    const h1 = document.createElement("h1");
    h1.textContent = data.location.name;
    const country = document.createElement("p");
    country.textContent = data.location.country;
    const time = document.createElement("p");
    time.textContent = new Date().toDateString();
    const cordsAndRegion = document.createElement("p");
    cordsAndRegion.textContent = `Lat: ${data.location.lat} Lon: ${data.location.lon} Region: ${data.location.region}`;
    cordsAndRegion.classList.add("mobile");
    const sunset = document.createElement("div");
    const sunrise = document.createElement("div");
    const sunsetIcon = document.createElement("img");
    const sunriseIcon = document.createElement("img");
    sunsetIcon.src = sunsetIconpng;
    sunriseIcon.src = sunriseIconpng;
    const sunsetTime = document.createElement("p");
    const sunriseTime = document.createElement("p");
    sunsetTime.textContent = data.forecast.forecastday[0].astro.sunset;
    sunriseTime.textContent = data.forecast.forecastday[0].astro.sunrise;  
    sunset.appendChild(sunsetIcon);
    sunset.appendChild(sunsetTime);
    sunrise.appendChild(sunriseIcon);
    sunrise.appendChild(sunriseTime);
    const temp = document.createElement("div");
    temp.classList.add("temp");
    const tempValue = document.createElement("p");
    if (unit === "celcius") {
        tempValue.textContent = `${data.current.temp_c} °`;
    } else {
        tempValue.textContent = `${data.current.temp_f} °`;
    }
    const feelslike = document.createElement("p");
    if (unit === "celcius") {
        feelslike.textContent = `${data.forecast.forecastday[0].day.maxtemp_c}/${data.forecast.forecastday[0].day.mintemp_c} Feels like ${data.current.feelslike_c} °`;
    } else {
        feelslike.textContent = `F${data.forecast.forecastday[0].day.maxtemp_f}/${data.forecast.forecastday[0].day.mintemp_f} eels like ${data.current.feelslike_f} °`;
    }
    temp.appendChild(tempValue);
    temp.appendChild(feelslike);
    const condition = document.createElement("div");
    condition.classList.add("codition");
    const iconImg = document.createElement("img");
    iconImg.src = data.current.condition.icon;
    const conditionText = document.createElement("p");
    conditionText.textContent = data.current.condition.text;
    condition.appendChild(iconImg);
    condition.appendChild(conditionText);
    mainWeather.appendChild(h1);
    mainWeather.appendChild(country);
    mainWeather.appendChild(time);
    mainWeather.appendChild(sunset);
    mainWeather.appendChild(sunrise);
    mainWeather.appendChild(cordsAndRegion);
    mainWeather.appendChild(temp);
    mainWeather.appendChild(condition);

    const humidity = miniCard({
        title: "Humidity",
        value: data.current.humidity,
        unit: " %",
        icon: humidIcon
    });
    const windSpeed = miniCard({
        title: "Wind Speed",
        value: unit ==="celcius"?data.current.wind_kph: data.current.wind_mph,
        unit: unit === "celcius"?"km/h":"m/h",
        icon: windIcon
    });
    const uv = miniCard({
        title: "UV Index",
        value: data.current.uv,
        unit: "",
        icon: sunnyIcon
    });
    const windDirection = miniCard({
        title: "Wind Direction",
        value: data.current.wind_dir,
        unit: "",
        icon: windIcon
    });
    const visibility = miniCard({
        title: "Visibility",
        value: unit === "celcius"?data.current.vis_km: data.current.vis_miles,
        unit: unit === "celcius"?"km": "miles",
        icon: visibilityIcon
    });
    const cloud = miniCard({
        title: "Cloud Coverage",
        value: data.current.cloud,
        unit: "%",
        icon: cloudIcon
    });

    otherWeather.appendChild(humidity);
    otherWeather.appendChild(windSpeed);
    otherWeather.appendChild(windDirection);
    otherWeather.appendChild(uv);
    otherWeather.appendChild(visibility);
    otherWeather.appendChild(cloud);

    return { mainWeather, otherWeather };
}
