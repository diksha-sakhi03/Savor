const jwt= require("jsonwebtoken");
require("dotenv").config();
const foodPartner= require("../models/FoodPartner.js");
const UserModel= require("../models/UserModel.js");
const User = require("../models/UserModel.js");

async function authFoodPartnerMiddleware(req, res, next){
    
    // STEP1: extract the token from the cookie
    const token= req.cookies.token;

    //STEP2: check if token exists
    if(!token){
        return res.status(401).json({
            message:"Please login first"
        });
    }


    try{
    //STEP3: verify the token
    const payload= jwt.verify(token, process.env.JWT_SECRET_KEY);

    // //STEP4: attach info to the request
    // req.user=payload;
    const id= payload.fpId;
    const foodPartnerdetails= await foodPartner.findById(id);
    req.foodPartner= foodPartnerdetails;

    console.log("authenticated user");

    //STEP 5: allow request to continue
    next();


    }catch(err){
        console.log(err.message);
        return res.status(401).json({
            message:"Invalid or expired token"
        });

    }

    //using try and catch because in jwt.verify if the token is correct the payload is returned and else it throws an error 

    


}

async function authUserMiddleware(req,res,next){
    const token= req.cookies.token;
    if(!token){
        return res.status(400).json({
            message: "login to continue"
        });
    }

    try{
        const payload= jwt.verify(token,process.env.JWT_SECRET_KEY);
        const document= UserModel.findById(payload.userId);
        req.user=document;
        next();


    }catch(err){
        console.log(err.message);
        res.status(400).json({
            message:"invalid token"
        });
    }
    
}
module.exports={
    authFoodPartnerMiddleware,
    authUserMiddleware
};