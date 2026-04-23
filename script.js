const apiKey = "47a1d459ebbd8c7cf126d11f6ea71f4c";

const input = document.getElementById("cityInput");
const loader = document.getElementById("loader");
const body = document.getElementById("body");


input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") getWeather();
});


async function getWeather() {
    const city = input.value.trim();
    if (!city) return alert("Enter city name");

    fetchWeather(`q=${city}`);
}


function getLocationWeather() {
    navigator.geolocation.getCurrentPosition((pos) => {
        const lat = pos.coords.latitude;
        const lon = pos.coords.longitude;
        fetchWeather(`lat=${lat}&lon=${lon}`);
    });
}


async function fetchWeather(query) {
    const error = document.getElementById("error");
    const weatherBox = document.getElementById("weatherBox");

    loader.style.display = "block";
    weatherBox.style.display = "none";
    error.textContent = "";

    try {
      
        const res = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?${query}&appid=${apiKey}&units=metric`
        );
        if (!res.ok) throw new Error();

        const data = await res.json();

        document.getElementById("cityName").textContent = data.name;
        document.getElementById("temp").textContent = `🌡 ${data.main.temp}°C`;
        document.getElementById("condition").textContent = data.weather[0].main;
        document.getElementById("humidity").textContent = `💧 ${data.main.humidity}%`;
        document.getElementById("wind").textContent = `🌬 ${data.wind.speed}`;

        document.getElementById("icon").src =
            `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

        weatherBox.style.display = "block";

        
        const type = data.weather[0].main.toLowerCase();
        if (type.includes("rain")) body.style.background = "#4e54c8";
        else if (type.includes("clear")) body.style.background = "#f7971e";
        else body.style.background = "#4facfe";

        getForecast(data.coord.lat, data.coord.lon);

    } catch {
        error.textContent = "City not found!";
    } finally {
        loader.style.display = "none";
    }
}

async function getForecast(lat, lon) {
    const forecastDiv = document.getElementById("forecast");

    const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );

    const data = await res.json();

    forecastDiv.innerHTML = "";

    data.list.slice(0, 5).forEach(item => {
        const div = document.createElement("div");
        div.innerHTML = `
      <p>${item.dt_txt.split(" ")[0]}</p>
      <p>${item.main.temp}°C</p>
    `;
        forecastDiv.appendChild(div);
    });
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}