const express = require("express");
const router = express.Router();

//mentioning there is a controller folder
const adminController = require("../controllers/adminController");

//related controllers allocating to each routes or Display pages
router.get("/login", adminController.showAdminLoginPage);
router.get("/dashboard", adminController.showDashboard);

// Form Submission
router.post("/login", adminController.login);

// Logout
router.get("/logout", adminController.logout);

//exporting routes to connect in server.js
module.exports = router;