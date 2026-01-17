const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
 app.use(cors());
 app.use(express.json());

 const productRoutes = require("./routes/product.routes");
 app.use("/",productRoutes);


 mongoose.connect("mongodb://127.0.0.1:27017/admin")
 .then(() => {
    console.log("MongoDB Connected");
 })
 .catch((err) => {
    console.log("DB connection error",err);
 });

 app.get("/",(req,res)=>{
    res.send("Admin product server running");
 });

 app.listen(7000,() => {
    console.log("Server running on port 7000");
 });
