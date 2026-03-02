async function getWeather(city){
    
    try{
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=311a56bd156ae42f83e29e8ec5ae6a40&units=metric`;
        let response = await fetch(url);
        let data = await response.json();

        if(data.cod === "404"){
            document.querySelector(".weather-info").innerHTML = `<h2>City not found</h2>`;
            return;
        }
         document.querySelector(".weather-info").innerHTML = `
        <h2>City: ${data.name}</h2>
        <p>Temperature: ${data.main.temp}°C</p>
        <p>Humidity: ${data.main.humidity}%</p>
        <p>Weather: ${data.weather[0].main}</p>
        <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;
    }
    catch(error){
         document.querySelector(".weather-info").innerHTML = `
            <p style="color:red;">${error.message}</p>
        `;

        console.log("Error:", error);
    }

};  

const form = document.querySelector('.weather-form');
form.addEventListener('submit',(e)=>{
    e.preventDefault();
    let city = document.getElementById("city-input").value;
    getWeather(city);
});






