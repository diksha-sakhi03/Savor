const User= require("../models/UserModel.js");
const foodPartner= require("../models/FoodPartner.js")
const bcrypt=require("bcrypt");
//status code: 400- invalid data
const regex = /[^a-zA-Z0-9 ]/;
const jwt= require("jsonwebtoken");
const dotenv= require("dotenv");
dotenv.config();


async function registerUser(req,res){
    const username= req.body.username;
    const email= req.body.email;
    const phone= req.body.phone;
    const password= req.body.password;

    if(!email.includes("@")){
        return res.status(400).json({
            message:"Invalid email"
        });
    }
    const existingUser= await User.findOne({email});
    if(existingUser){
        return res.status(400).json({
            message:"invalid email"
        })
    }
    if(phone.length!==10 || !/^\d{10}$/.test(phone)){
        return res.status(400).json({
            message:"invalid phone"
        });
    }
    if(password.length<8 || !regex.test(password)){
        return res.status(400).json({
            message: "invalid password"
        });
    }

    const hashedPassword= await bcrypt.hash(password,10);

    const newUser= await User.create({
        username:username,
        email:email,
        phone:phone,
        password:hashedPassword
    });

    // try{
    //     await newUser.save();
    //     console.log("user saved");
    //     return res.status(200).json({
    //         message: "user registered successfully"
    //     });
    // }catch(error){
    //     return res.status(500).json({
    //         message:"Something went wrong"
    //     });

    // }
    const token= jwt.sign(
        {userId :newUser._id,
            role:"user"
        },
        process.env.JWT_SECRET_KEY,
        

    );
    res.cookie("token",token);
    res.status(201).json({
        message:"User registered successfully",
        user:{
            _id: newUser._id,
            email:newUser.email,
            username:newUser.username
            
        }
    })


}
async function loginUser(req,res){
    
        const userDocument= await User.findOne({email: req.body.email});
        
        if(!userDocument){
            return res.status(400).json({
                message:"user not registered since invalid email or password"
            });
        }
        console.log("user found");
        const isPasswordMatch= await bcrypt.compare(req.body.password,userDocument.password);
        if(!isPasswordMatch){
            return res.status(401).json({
                message:"invalid password"
            });
        }

        const token= jwt.sign(
            {userId:userDocument._id,
                role:"user"
            },
            process.env.JWT_SECRET_KEY
        );

        res.cookie("token",token);
        res.status(200).json({
            message:"user successfully logged in",
            user:{
            _id: userDocument._id,
            email:userDocument.email,
            username:userDocument.username
            
        }
        });

}
function logoutUser(req,res){
    
    res.clearCookie("token");
    res.status(200).json({
        message:"user successfully logged out"
    });

}



async function registerFoodPartner(req,res){
    const {name,email,password}=req.body;
    
    if(!email.includes("@")){
        return res.status(400).json({
            message:"invalid email"
        });
    }

    const foundEmail= await foodPartner.findOne({email});
    if(foundEmail){
        return res.status(400).json({
            message: "user already registered"
        });
    }

    
    if(password.length<8 || !regex.test(password)){
        return res.status(400).json({
            message: "invalid password"
        });
    }

    const hashedPassword= await bcrypt.hash(password,10);
    const newFoodPartner= await foodPartner.create({
        name:name,
        email:email,
        password:hashedPassword
    });

    const token= jwt.sign(
        {fpId:newFoodPartner._id,
            role:"foodPartner"
        },
        process.env.JWT_SECRET_KEY
    )
    res.cookie("token", token);
    res.status(200).json({
        message: "food partner registered succesfully",
        foodUser:{
            name:newFoodPartner.name,
            email:newFoodPartner.email
        }
    });


}
async function loginFoodPartner(req,res){

    const foodPartnerDocument= await foodPartner.findOne({email:req.body.email});
    if(!foodPartnerDocument){
        return res.status(400).json({
            message: "food partner not registered"
        })
    }

    const passwordVerify= await bcrypt.compare(req.body.password,foodPartnerDocument.password);
    if(!passwordVerify){
        return res.status(400).json({
            message:"incorrect password"
        });
    }
    const token= jwt.sign(
        {fpId:foodPartnerDocument._id,
            role:"foodPartner"
        },
        process.env.JWT_SECRET_KEY
    )
    res.cookie("token", token);
    res.status(200).json({
        message: "food partner registered succesfully",
        foodUser:{
            name:foodPartnerDocument.name,
            email:foodPartnerDocument.email
        }
    }); 


}
function logoutFoodPartner(req,res){
    
    res.clearCookie("token");
    res.status(200).json({
        message:"user successfully logged out"
    });


}


module.exports= {registerUser,loginUser,logoutUser,
    registerFoodPartner, loginFoodPartner, logoutFoodPartner
};
