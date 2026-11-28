const express= require("express");
const foodItem= require("../models/fooditems.js");
const storageService= require("../services/storage.service.js");
const {v4:uuid}= require("uuid");

async function createFood(req,res){
    // const {name,video,description,foodPartner}=req.body;
    // const newFoodItem= await foodPartner.create({
    //     name:name,
    //     video:video,
    //     description:description,
    //     foodPartner:foodPartner

    // });
    // console.log(req.foodPartner);
    // console.log(req.body); 
    // console.log(req.file);

    const fileUploadResult= await storageService.uploadFile(req.file.buffer, uuid());
    console.log(fileUploadResult);
    if(!fileUploadResult){
        res.status(400).json({
            message:" not able to store video file in imagekit"
        });
    }

    const {name,description}=req.body;
    const newFoodItem= await foodItem.create({
        name:name,
        description:description,
        video:fileUploadResult.url,
        foodPartner:req.foodPartner._id

    });

    res.status(201).json({
        message: "food item created",
        item:newFoodItem
    });


      
    res.send("food item created")
}

async function getFoodReels(req,res){
    const fooditems= await foodItem.find({});
    res.status(200).json({
        message: "food items fetched successfully",
        fooditems
    })

}

module.exports={
    createFood,
    getFoodReels
}