const axios = require("axios");

async function fromOpenMeteo() {
  const url = "https://api.open-meteo.com/v1/forecast?latitude=36.75&longitude=3.06&current=temperature_2m,relative_humidity_2m";
  const { data } = await axios.get(url);
  return {
    temperature: data.current.temperature_2m,
    humidity: data.current.relative_humidity_2m,
    timestamp: new Date()
  };
}

async function fromMetNorway() {
  const url = "https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=36.75&lon=3.06";
  const { data } = await axios.get(url, {
    headers: { "User-Agent": "bouremad.onrender.com" }
  });
  const series = data.properties.timeseries;
  const now = series.filter(t => new Date(t.time) <= new Date()).pop() || series[0];
  return {
    temperature: now.data.instant.details.air_temperature,
    humidity: now.data.instant.details.relative_humidity,
    timestamp: new Date()
  };
}

async function fetchWeather() {
  try {
    return await fromOpenMeteo();
  } catch (error) {
    return await fromMetNorway();
  }
}

module.exports = fetchWeather;
