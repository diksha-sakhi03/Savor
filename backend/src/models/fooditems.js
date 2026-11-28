const mongoose= require("mongoose");

const foodSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    video:{
        type:String,
        required:true
        // here video is a string becaus we would be storing the url of the video in the database rather than storing the file hence type is string and not file
    },
    description:{
        type:String
    },
    foodPartner:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "foodPartner"

    }


});

const foodItem= mongoose.model("foodItem", foodSchema);

module.exports= foodItem;