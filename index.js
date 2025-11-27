const express  = require('express')
const env = require('dotenv')
const colors = require('colors')
const connect_db = require("./Config/db")
const app = express();
env.config()
connect_db()









const port = process.env.PORT;

app.listen(port,()=>{
    console.log("server is running ".bgGreen)
})