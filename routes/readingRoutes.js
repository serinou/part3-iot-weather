const express = require('express')
const router=express.Router()
const Reading = require("../models/Reading")
const fetchWeather = require("../utils/fetchWeather")
router.post('/readings/fetch-now',async(req,res)=>{
    const fetch = await fetchWeather()
    const readings = await Reading.create(fetch)
    res.json(readings)
})
router.get('/readings/current',async(req,res)=>{
    const readings = await Reading.findOne().sort({timestamp:-1})
    res.json(readings)
})
router.get('/readings/last24',async(req,res)=>{
    const time = new Date(Date.now()-24*60*60*1000)
    const readings = await Reading.find({timestamp:{$gte: time}})
    res.json(readings)
})
router.get('/readings',async(req,res)=>{
    const readings= await Reading.find()
    res.json(readings)
})
router.delete('/readings/:id',async(req,res)=>{
    await Reading.findByIdAndDelete(req.params.id)
    res.json({message : 'readings deleted'})
})
module.exports = router