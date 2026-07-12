const express = require ( "express");
const router = express.Router();

//mentioning there is a controller folder
const userController = require("../controllers/userController");

//related controllers allocating to each routes
router.get("/", userController.showLoginPage);
router.get("/signup", userController.showSignupPage);
router.get("/home", userController.showHomePage);
//test route
router.get("/test", userController.createTestUser);
//exporting routes to connect in server.js
module.exports = router;