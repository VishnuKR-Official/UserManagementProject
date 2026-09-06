const express = require("express");
const router = express.Router();

//mentioning there is a controller folder
const userController = require("../controllers/userController");
//mentioning there is a middleware folder and authMiddleware file or imported the authMiddleware module
const isAuthenticated = require("../middlewares/authMiddleware");

//related controllers allocating to each routes and also added post routes
// Display pages
router.get("/", userController.showLoginPage);
router.get("/signup", userController.showSignupPage);
router.get("/home", isAuthenticated, userController.showHomePage);

router.get("/blocked", (req, res) => {
    res.render("error/blocked");
});

router.get(
    "/check-status",
    userController.checkUserStatus
);


// Form Submission
router.post("/login", userController.login);
router.post("/signup", userController.signup);

//delete account feature route in my profile
router.delete(
    "/delete-account",
    isAuthenticated,
    userController.deleteAccount
);

// Logout
router.get("/logout", userController.logout);

//exporting routes to connect in server.js
module.exports = router;