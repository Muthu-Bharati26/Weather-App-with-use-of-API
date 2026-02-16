const btn=document.getElementById("btn")
btn.addEventListener("click",getWeather)

const apikey="bd5e378503939ddaee76f12ad7a97608"

let city=document.getElementById("city")
city.addEventListener("keypress",function(k){
        if(k.key=="Enter"){
            getWeather()
        }
})
window.onload=function(){
    const lastcity=localStorage.getItem("lastcity");
    if(lastcity){
        city.value = lastcity;
        getWeather()
    }
}
function getWeather(){
    const cityval=city.value
    

    if(cityval===""){
        alert("Please Enter city Name")
        return;
    }
    localStorage.setItem('lastcity',cityval)
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityval}&appid=${apikey}&units=metric`;
    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data)
            displayWeather(data);
        })
        .catch(error =>{
            console.log(error);
        });
}
function displayWeather(data){
    const result = document.getElementById("result");



    if(data.cod !=200){
        result.innerHTML = `❌ ${data.message}`;
        return;
    }
    const iconcode=data.weather[0].icon
    const icon = `https://openweathermap.org/img/wn/${iconcode}@2x.png`;
    const temp=data.main.temp
    const app=document.getElementById("app")
    if (temp > 30) {
        app.style.background = "#ff9966"; // hot
    } 
    else if (temp < 20) {
        app.style.background = "#66ccff"; // cold
    } 
    else {
        app.style.background = "#87CEEB"; // normal
    }

    result.innerHTML = `
        <h3>${data.name}</h3>
        <img src="${icon}" alt="weather icon">
        <p>🌡️ Temp: ${data.main.temp} °C</p>
        <p>☁️ Weather: ${data.weather[0].main}</p>
        <p>💧 Humidity: ${data.main.humidity}%</p>
        <p>🌬️ Wind: ${data.wind.speed} m/s</p>
    `;

}