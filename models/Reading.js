const mongoose =require('mongoose')
const schema = new mongoose.Schema({
    temperature :{type : Number, required : true},
    humidity :{type : Number, required : true},
    timestamp : {type : Date, required : true}
})
const Reading= mongoose.model('Reading', schema)
module.exports= Reading