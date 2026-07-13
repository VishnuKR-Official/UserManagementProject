const express = require ( "express");
const router = express.Router();

//mentioning there is a controller folder
const userController = require("../controllers/userController");

//related controllers allocating to each routes and also added post routes
// Login
router.get("/", userController.showLoginPage);
router.post("/login", userController.login);

// Signup
router.get("/signup", userController.showSignupPage);
router.post("/signup", userController.signup);

// Home
router.get("/home", userController.showHomePage);

// Logout
router.get("/logout", userController.logout);

//exporting routes to connect in server.js
module.exports = router;