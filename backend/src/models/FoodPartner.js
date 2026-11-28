const mongoose= require("mongoose");

const foodPartnerSchema= new mongoose.Schema({
    name: {
        type:String,
        required:true,
        trim:true,
        
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    }

});

const foodPartner= new mongoose.model("foodPartner",foodPartnerSchema);
module.exports=foodPartner;