require("dotenv").config();

const express = require("express");
const path = require("path");

const connectDB = require("./src/config/db");
const app = express();
const PORT = process.env.PORT || 3000;

//connecting Database
connectDB();

//setting view engine
app.set("view engine","ejs");
app.set("views", path.join(__dirname,"src", "views"));

//setting built in middleware for form data parsing
app.use(express.urlencoded({extended:true}));

//json parsing built in middleware if may be in future required to send json data or built APIs
app.use(express.json());

//static file serving 
app.use(express.static(path.join(__dirname,"src","public")));

//temporary routing
app.get("/", (req,res)=>{
res.render("user/login");
});

app.listen(PORT,()=>{
    console.log(`🚀 Server running on port: ${PORT}`);
});