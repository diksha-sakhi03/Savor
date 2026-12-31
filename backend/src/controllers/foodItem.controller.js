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

    if(!req.file){
        return res.status(400).json({ message: "A video file is required" });
    }
    const fileUploadResult= await storageService.uploadFile(req.file.buffer, uuid());
    console.log(fileUploadResult);
    if(!fileUploadResult){
        return res.status(400).json({
            message:"not able to store video file in imagekit"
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
}

async function getFoodReels(req,res){
    try{
        const fooditems= await foodItem.find({});
    res.status(200).json({
        message: "food items fetched successfully",
        fooditems
    })

    }catch(err){
        return res.status(400).json({
            message: err.message       })

    }
    

}



module.exports={
    createFood,
    getFoodReels
}