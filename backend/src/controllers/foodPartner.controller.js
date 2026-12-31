const express= require("express");
const foodPartnerModel= require("../models/FoodPartner.js")
const foodItemModel= require("../models/fooditems.js")



async function viewProfile(req,res){
    const id= req.params.id;
    //there r two taks: get all the details of the food partner
    // get all the reels belonging to the food partner

    //task1: get all the details of the food partner
    try{
        const partner= await foodPartnerModel.findById(id);
        // find all the reels associated with this partner
        const fooditems= await foodItemModel.find({
            foodPartner:id
        });

        res.status(200).json({
            message: "the partner and food reels found",
            partner:partner,
            foodreels: fooditems

        });


    }catch(err){
        res.status(400).json({
            message: " no such partner exists"
        });
    }
    
    
}

module.exports={ viewProfile};