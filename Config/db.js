const mongoose = require('mongoose');
const connect_db = async ()=>{
    try{
        await mongoose.connect(process.env.CONNECTION);
        console.log("db connected".bgMagenta)
    }catch(err){
        console.log("error ocurred")
    }

}

module.exports =connect_db