//  api key
// 44d005e39a53ade70f74e29c25335698 
// `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
const apiKey = "44d005e39a53ade70f74e29c25335698";

let btn = document.querySelector("#searchBtn");
let cityInput = document.querySelector("#city");

function searchWeather() {

    let cityValue = cityInput.value.trim();

    if(cityValue === ""){
        alert("Please enter a city name");
        return;
    }

    weatherSearch(cityValue);
}

// Button Click
btn.addEventListener("click", () => {
    searchWeather();
});

// Enter Key
cityInput.addEventListener("keydown", (event) => {

    if(event.key === "Enter"){
        searchWeather();
    }

});

async function weatherSearch(cityValue){

    try{

        const URL = `https://api.openweathermap.org/data/2.5/weather?q=${cityValue}&appid=${apiKey}&units=metric`;

        const weatherData = await fetch(URL);
        const data = await weatherData.json();


        if(data.cod == "404"){
            alert("City Not Found");
            return;
        }

        document.querySelector("#cityName").innerHTML = data.name;
        document.querySelector("#temp").innerHTML = data.main.temp + "°C";
        document.querySelector("#condition").innerHTML = data.weather[0].main;
        document.querySelector("#humidity").innerHTML = data.main.humidity + "%";
        document.querySelector("#wind").innerHTML = data.wind.speed + " km/h";

    }
    catch(error){

        console.log(error);
        alert("Something went wrong");

    }

}