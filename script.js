async function getWeather(){

    const city=document.getElementById("city").value;

    const weather=document.getElementById("weather");

    try{

        // Get coordinates of city
        let geo=await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`);

        let geoData=await geo.json();

        if(!geoData.results){
            weather.innerHTML="City not found";
            return;
        }

        let lat=geoData.results[0].latitude;
        let lon=geoData.results[0].longitude;
        let name=geoData.results[0].name;
        let country=geoData.results[0].country;

        // Get weather
        let response=await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`);

        let data=await response.json();

        weather.innerHTML=`
        <h2>${name}, ${country}</h2>
        <p>🌡 Temperature: ${data.current.temperature_2m} °C</p>
        <p>💧 Humidity: ${data.current.relative_humidity_2m}%</p>
        <p>🌬 Wind Speed: ${data.current.wind_speed_10m} km/h</p>
        `;

    }
    catch(error){
        weather.innerHTML="Error fetching weather data";
    }

}