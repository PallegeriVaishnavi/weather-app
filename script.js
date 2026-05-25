async function getWeather() {

    const city =
    document.getElementById("cityInput").value.trim();

    const apiKey =
    "6d3bb3c130a44e1ca9872522262505";

    const url =
    `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);

        if (data.error) {

            alert("City not found");

            return;
        }

        /* WEATHER DATA */

        document.getElementById("cityName").textContent =
        data.location.name;

        document.getElementById("temperature").textContent =
        `${data.current.temp_c}°C`;

        document.getElementById("weatherIcon").src =
        data.current.condition.icon;

        document.getElementById("description").textContent =
        data.current.condition.text;

        document.getElementById("humidity").textContent =
        `Humidity: ${data.current.humidity}%`;

        document.getElementById("wind").textContent =
        `Wind Speed: ${data.current.wind_kph} km/h`;

        /* BACKGROUND CHANGE */

        const condition =
        data.current.condition.text.toLowerCase();

        if(condition.includes("sun")){

            document.body.style.backgroundImage =
            "linear-gradient(135deg,#f59e0b,#f97316)";
        }

        else if(condition.includes("cloud")){

            document.body.style.backgroundImage =
            "linear-gradient(135deg,#6b7280,#374151)";
        }

        else if(condition.includes("rain")){

            document.body.style.backgroundImage =
            "linear-gradient(135deg,#0f172a,#1e3a8a)";
        }

        else if(condition.includes("mist") ||
                condition.includes("fog") ||
                condition.includes("haze")){

            document.body.style.backgroundImage =
            "linear-gradient(135deg,#94a3b8,#64748b)";
        }

        else{

            document.body.style.backgroundImage =
            "linear-gradient(135deg,#0f172a,#1e293b)";
        }

    }

    catch (error) {

        console.log(error);

        alert("Error fetching weather");

    }

}

/* ENTER KEY SEARCH */

document.getElementById("cityInput")
.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        getWeather();

    }

});

/* LOCATION WEATHER */

function getLocationWeather(){

    navigator.geolocation.getCurrentPosition(
        success,
        error
    );

}

async function success(position){

    const lat = position.coords.latitude;

    const lon = position.coords.longitude;

    const apiKey =
    "6d3bb3c130a44e1ca9872522262505";

    const url =
    `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${lat},${lon}`;

    const response = await fetch(url);

    const data = await response.json();

    document.getElementById("cityName").textContent =
    data.location.name;

    document.getElementById("temperature").textContent =
    `${data.current.temp_c}°C`;

    document.getElementById("weatherIcon").src =
    data.current.condition.icon;

    document.getElementById("description").textContent =
    data.current.condition.text;

    document.getElementById("humidity").textContent =
    `Humidity: ${data.current.humidity}%`;

    document.getElementById("wind").textContent =
    `Wind Speed: ${data.current.wind_kph} km/h`;

}

function error(){

    alert("Location access denied");

}