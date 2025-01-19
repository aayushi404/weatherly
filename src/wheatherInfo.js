//weather api calls
const API_KEY = "000a95d6b1544fe5b96142742251601";
const BASE_URL = "https://api.weatherapi.com/v1/";

/*async function getCurrentWeather(city) {
    const response = await fetch(`${BASE_URL}/current.json?key=${API_KEY}&q=${city}&aqi=yes`);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    console.log(data);
    return data;
}*/

async function getForecast(city) {
    const response = await fetch(`${BASE_URL}forecast.json?key=${API_KEY}&q=${city}&days=10&aqi=yes`);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
}

async function searchCity(city) {
    const response = await fetch(`${BASE_URL}/search.json?key=${API_KEY}&q=${city}`);
    if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
}

/*const getWeatherdata = (city) => {
    getForecast(city).then(data => data ).catch(err => console.log(err));
}*/

export { getForecast, searchCity };