
export function miniCard({ title, value, unit, icon }) {
    const card = document.createElement("div");
    card.classList.add("mini-card");
    const cardIcon = document.createElement("img");
    cardIcon.src = icon;
    const cardTitle = document.createElement("p");
    cardTitle.textContent = title;
    const cardValue = document.createElement("p");
    cardValue.textContent = value + unit;
    cardIcon.classList.add("mini-card-element");
    cardTitle.classList.add("mini-card-element");
    cardValue.classList.add("mini-card-element");
    card.appendChild(cardIcon);
    card.appendChild(cardTitle);
    card.appendChild(cardValue);
    return card;
}

export function hourCard({ title, time, icon, value, temp, rain, wind }) {
    const card = document.createElement("div");
    card.classList.add("hour-card");
    const cardTitle = document.createElement("p");
    cardTitle.textContent = title;
    const cardTime = document.createElement("p");
    cardTime.textContent = time;
    const cardIcon = document.createElement("img");
    cardIcon.src = icon;
    const cardValue = document.createElement("p");
    cardValue.textContent = value;
    const cardTemp = document.createElement("div");
    const tempImg = document.createElement("img");
    tempImg.src = temp.url;
    const tempValue = document.createElement("p");
    tempValue.textContent = temp.value;
    cardTemp.appendChild(tempImg);
    cardTemp.appendChild(tempValue);
    const cardRain = document.createElement("div");
    const rainImg = document.createElement("img");
    rainImg.src = rain.url;
    const rainValue = document.createElement("p");
    rainValue.textContent = rain.value;
    cardRain.appendChild(rainImg);
    cardRain.appendChild(rainValue);
    const cardWind = document.createElement("div");
    const windImg = document.createElement("img");
    windImg.src = wind.url;
    const windValue = document.createElement("p");
    windValue.textContent = wind.value;
    cardWind.appendChild(windImg);
    cardWind.appendChild(windValue);
    cardTitle.classList.add("hour-card-element")
    cardTime.classList.add("hour-card-element")
    cardIcon.classList.add("hour-card-element")
    cardValue.classList.add("hour-card-element")
    cardTemp.classList.add("hour-card-element")
    cardRain.classList.add("hour-card-element")
    cardWind.classList.add("hour-card-element")
    card.appendChild(cardTitle);
    card.appendChild(cardTime);
    card.appendChild(cardIcon);
    card.appendChild(cardValue);
    card.appendChild(cardTemp);
    card.appendChild(cardRain);
    card.appendChild(cardWind);
    return card;
}

export function dayCard({ time, icon, title, otherInfo }) {
    const card = document.createElement("div");
    card.classList.add("day-card");
    const cardTime = document.createElement("p");
    cardTime.textContent = time;
    const cardIcon = document.createElement("img");
    cardIcon.src = icon;
    const cardTitle = document.createElement("p");
    cardTitle.textContent = title;
    const cardOther = document.createElement("p");
    cardOther.innerHTML = `lo:${otherInfo.lowTemp} | hi:${otherInfo.highTemp} | <img src="${otherInfo.rain.url}"> ${otherInfo.rain.value}`;
    cardTime.classList.add("day-card-element");
    cardIcon.classList.add("day-card-element");
    cardTitle.classList.add("day-card-element");
    cardOther.classList.add("day-card-element");
    card.appendChild(cardTime);
    card.appendChild(cardIcon);
    card.appendChild(cardTitle);
    card.appendChild(cardOther);
    return card;
}