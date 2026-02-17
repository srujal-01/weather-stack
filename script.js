const key = "b19da49aa000e95ef2c284d848ce6d39";
const url = "http://api.weatherstack.com/";
let chart;

function getCity(){
  return document.getElementById("city").value;
}

function show(city,temp,weather,humidity,wind,icon){
  document.getElementById("icon").innerHTML =
    "<img src='" + icon + "'>";

  document.getElementById("output").innerHTML =
    "City: " + city + "<br>" +
    "Temperature: " + temp + " °C<br>" +
    "Weather: " + weather + "<br>" +
    "Humidity: " + humidity + "%<br>" +
    "Wind: " + wind + " km/h";

  drawChart(temp);
}

function drawChart(temp){
  const ctx = document.getElementById('chart');
  if(chart) chart.destroy();

  chart = new Chart(ctx,{
    type:'line',
    data:{
      labels:["Morning","Noon","Evening","Night"],
      datasets:[{
        data:[temp-2,temp,temp+1,temp-1],
        borderColor:"white",
        tension:0.4
      }]
    }
  });
}

async function current(){
  let r = await fetch(url+"current?access_key="+key+"&query="+getCity());
  let d = await r.json();
  show(d.location.name, d.current.temperature, d.current.weather_descriptions[0], d.current.humidity, d.current.wind_speed, d.current.weather_icons[0]);
}

async function historical(){
  let r = await fetch(url+"historical?access_key="+key+"&query="+getCity()+"&historical_date=2024-02-01");
  let d = await r.json();
  let h = d.historical["2024-02-01"];
  show(getCity(), h.temperature, h.weather_descriptions[0], h.humidity, h.wind_speed, h.weather_icons[0]);
}

async function timeseries(){
  let r = await fetch(url+"historical?access_key="+key+"&query="+getCity()+"&historical_date_start=2024-02-01&historical_date_end=2024-02-03");
  let d = await r.json();
  let day = Object.values(d.historical)[0];
  show(getCity(), day.temperature, day.weather_descriptions[0], day.humidity, day.wind_speed, day.weather_icons[0]);
}

async function forecast(){
  let r = await fetch(url+"forecast?access_key="+key+"&query="+getCity());
  let d = await r.json();
  let day = Object.values(d.forecast)
  }