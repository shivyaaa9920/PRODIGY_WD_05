const apiKey = "015c4215ea2641b0b6b22520262202";

async function getWeather(){

    const city = document.getElementById("city").value;

    if(city === ""){
        alert("Enter city name");
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;

    try{
        const response = await fetch(url);
        const data = await response.json();

        document.getElementById("cityName").innerText =
            data.location.name + ", " + data.location.country;

        document.getElementById("temp").innerText =
            "🌡 Temperature: " + data.current.temp_c + " °C";

        document.getElementById("desc").innerText =
            "☁ Condition: " + data.current.condition.text;

    }catch(error){
        alert("City not found");
    }
}