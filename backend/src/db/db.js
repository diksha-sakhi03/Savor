const mongoose= require("mongoose");
const dotenv=require("dotenv");
dotenv.config();

async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("database connected successfully!!");


    }
    catch(error){
        console.log("MongoDB connection failed", error.message);

    }

}
module.exports=connectDB;