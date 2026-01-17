const express = require("express");
const router = express.Router();

const Product = require("../models/product.model");

router.post("/addproduct",async(req,res) => {
    try{
        const product = new Product(req.body);
        await product.save();
        res.status(200).json({message:"Product added successfully"});
    }catch(error){
        res.status(500).json({message:"Error adding product"});
    }  
});

router.get("/getallproducts",async(req,res) => {
    try{
        const products = await Product.find();
        res.status(200).json(products);
    }catch(error){
        res.status(500).json({message:"Error fetching products"});
    }
});

module.exports = router;