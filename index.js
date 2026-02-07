let map;
let marker;

window.initMap = function(lat = 20.5937, lon = 78.9629) {
    map = new google.maps.Map(document.getElementById("map"), {
        center: { lat, lng: lon },
        zoom: 5,
    });
};

function updateMap(lat, lon, city) {
    const pos = { lat, lng: lon };
    map.setCenter(pos);
    map.setZoom(10);

    if (marker) {
        marker.setPosition(pos);
        marker.setTitle(city);
    } else {
        marker = new google.maps.Marker({
            position: pos,
            map: map,
            title: city
        });
    }
}

const btn = document.getElementById("searchBtn");
const cityName = document.getElementById("cityName");
const API_key = "a020c8b4fab16c5ecce5b73dbb4681e8";

async function fetchDataByCity(city) {
    try {
        cityName.value = "";
        let res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_key}&units=metric`
        );
        let result = await res.json();
        if (result.message) {
            document.getElementById("secondDiv").innerHTML = `<h1>${city} ${result.message}</h1>`;
            return;
        }
        displayWeather(result);
        updateMap(result.coord.lat, result.coord.lon, result.name);
    } catch (err) {
        console.log(err.message);
    }
}

async function fetchDataByCoordinates(lati, longi) {
    try {
        let res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${lati}&lon=${longi}&appid=${API_key}&units=metric`
        );
        let result = await res.json();
        displayWeather(result);
        updateMap(lati, longi, result.name);
    } catch (err) {
        console.log(err.message);
    }
}

btn.addEventListener("click", () => fetchDataByCity(cityName.value));

document.getElementById("currLoc").addEventListener("click", () => {
    navigator.geolocation.getCurrentPosition((position) => {
        let lati = position.coords.latitude;
        let longi = position.coords.longitude;
        fetchDataByCoordinates(lati, longi);
    });
});

function displayWeather({ name, main, wind, weather }) {
    document.getElementById("secondDiv").innerHTML = `                
    <div id="weatherInfo">
        <p id="temp">${main.temp}°C</p>
        <p class="desc">${weather[0].description}</p>
        <img src='https://openweathermap.org/img/w/${weather[0].icon}.png'>
        <p id="city">${name}</p>
        <div class="otherInfo">
            <div class="wind">
                <p>Wind</p>
                <p>${wind.speed}m/s</p>
            </div>
            <div class="wind">
                <p>Pressure</p>
                <p>${main.pressure}hPa</p>
            </div>
            <div class="wind">
                <p>Humidity</p>
                <p>${main.humidity}%</p>
            </div>
        </div>
    </div>`;
}
