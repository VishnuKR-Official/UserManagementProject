const express = require ( "express");
const router = express.Router();

//mentioning there is a controller folder
const userController = require("../controllers/userController");

//related controllers allocating to each routes and also added post routes
// Display pages
router.get("/", userController.showLoginPage);
router.get("/signup", userController.showSignupPage);
router.get("/home", userController.showHomePage);

// Form Submission
router.post("/login", userController.login);
router.post("/signup", userController.signup);


// Logout
router.get("/logout", userController.logout);

//exporting routes to connect in server.js
module.exports = router;