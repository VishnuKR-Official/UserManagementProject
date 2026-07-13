require("dotenv").config();

const express = require("express");
const path = require("path");
const session = require("express-session");

//mentioning file db.js is there for connecting mongodb
const connectDB = require("./src/config/db");
//mentioning to server there is routes folder and userRoute,adminRoutes files in src folder to connect with routes
const userRoutes = require("./src/routes/userRoutes");
const adminRoutes = require("./src/routes/adminRoutes");
const app = express();
const PORT = process.env.PORT;

//connecting Database
connectDB();

//configuring session
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

//setting view engine
app.set("view engine","ejs");
app.set("views", path.join(__dirname,"src", "views"));

//setting built in middleware for form data parsing
app.use(express.urlencoded({extended:true}));

//json parsing built in middleware if may be in future required to send json data or built APIs
app.use(express.json());

//static file serving 
app.use(express.static(path.join(__dirname,"src","public")));

//preventing back button access 
app.use((req, res, next) => {
    res.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
    next();
});

//use the route file
app.use("/",userRoutes);
app.use("/admin",adminRoutes);

app.listen(PORT,()=>{
    console.log(`🚀 Server running on port: ${PORT}`);
});