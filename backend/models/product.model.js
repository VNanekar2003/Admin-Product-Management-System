const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    pid:{
        type:Number,
        required:true
    },
    pname:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    brand:{
        type:String,
        required:true
    }
    
});

module.exports = mongoose.model("Product",productSchema);