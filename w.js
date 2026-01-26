const apiKey = "eb02ce71467feae37063971d1f6e5478";

document.getElementById("weatherForm").addEventListener("submit", function (e) {
   e.preventDefault();

    const city = document.querySelector("#cityInput").value.trim();

    if (city === "") {
        document.getElementById("weatherResult").innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`)
        .then(response => response.json())
        .then(data => {
            if (data.cod === "404") {
                document.getElementById("weatherResult").innerHTML = "<p>City not found.</p>";
            } else {
                document.getElementById("weatherResult").innerHTML = `
                    <h2>${data.name}, ${data.sys.country}</h2>
                    <p>Temperature: ${data.main.temp}°C</p>
                    <p>Weather: ${data.weather[0].description}</p>
                    <p>Humidity: ${data.main.humidity}%</p>
                    <p>Wind Speed: ${data.wind.speed} m/s</p>
                `;
            }
        })
        .catch(error => {
            document.getElementById("weatherResult").innerHTML = "<p>Error fetching data.</p>";
            console.error(error);
        });
});
