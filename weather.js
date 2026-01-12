const apikey="a3c2db3e88afc85b9fefc3cb1b9062cd"
function getWeather(){

const city=document.getElementById("cityinput").value;
const result=document.getElementById("weatherResult")

if (!city){
return result.innerHTML="Enter a city name"
}
const apiurl=`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}&units=metric`

fetch(apiurl)                  //sends request to apiurl,returns promise
.then(response=>response.json()) //turns response to json
.then(data=>{                  //a json obj contains info
    if(data.cod==="404"){     // short for code
      return result.innerHTML="City not found"
    }

    //without main it shows undefined
    const temp=data.main.temp    //data is part of temp and des
const description=data.weather[0].description   //gets the first weather data

result.innerHTML=`Temperature: ${temp}°C<br>Description: ${description}`
})

.catch(error=>{
result.innerHTML="Failed to fetch data"
console.error(error)
})
}
