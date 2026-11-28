const mongoose= require("mongoose")

//collection is a table and document is an individual record inside a table
//model is a tool through which we r able to interact with the user collection 
const userSchema= new mongoose.Schema({
    username:{
        type:String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },
    phone:{
        type:String,
        required:true,
        trim:true

    },
    password:{
        type:String,
        required:true

    }

},
{
    timestamps:true

}
);

const User=mongoose.model('User',userSchema);

module.exports=User

