const express = require('express')
const mongoose = require('mongoose')
const axios = require('axios')
const Reading = require("./models/Reading")
const fetchWeather = require("./utils/fetchWeather")
const readingRoutes = require("./routes/readingRoutes")
const app= express()
mongoose
.connect(process.env.MONGODB_URI||'mongodb://127.0.0.1:27017/WeatherDB')
.then(() => console.log("Connected to MongoDB"))
.catch(error => console.log(error.message));
app.use(express.json())
app.use(express.static("public"))
app.use('/api',readingRoutes)
async function fetchAndStore() {
    try {
        const data = await fetchWeather()
        await Reading.create(data)
    } catch (error) {
        console.log(error.message)
    }
}
setInterval(fetchAndStore, 60 * 60 * 1000)
const PORT = process.env.PORT || 3000;
app.listen(PORT, (error) => {
    if (error) return console.log(error.message);
    console.log("Serveur démarré sur http://localhost:" + PORT);
});
