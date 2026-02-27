const mongoose = require("mongoose");

var mongoURL = 'mongodb+srv://admin:admin1234@cluster0.ihcqzjc.mongodb.net/solace-suits'

mongoose.connect(mongoURL , {useUnifiedTopology : true , useNewUrlParser:true})

var connection = mongoose.connection

connection.on('error' , ()=>{
    console.log('Mongo DB Connection failed')  
})

connection.on('connected' , ()=>{  
    console.log('Mongo DB Connection Successful') 
})
  

module.exports = mongoose
  
 
