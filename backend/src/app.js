// to create the server
const express= require("express");
const app=express();
const cookieParser= require("cookie-parser");
const authRoutes= require("./routes/auth.routes.js");
const foodItemRoutes= require("./routes/foodItem.routes.js")
const foodPartner_routes= require("./routes/foodPartner_routes.js")
const cors= require("cors");


//this app is an instance of ur server
app.use(cookieParser());
app.use(express.json());
app.use(cors({
    origin:"http://localhost:5173",
    credentials: true
}));

app.use('/api/auth',authRoutes);
app.use('/api/foodItem',foodItemRoutes);
app.use('/api/view_profile',foodPartner_routes);


app.get("/",(req,res)=>{
    res.send("Hello word, welcome to my home page");
})
module.exports=app;