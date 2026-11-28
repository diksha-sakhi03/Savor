// to start the server
const app= require("./src/app.js")
const connectDB= require("./src/db/db.js")
app.listen(3000,()=>{
    console.log("server is running on port 3000");
})
connectDB();
