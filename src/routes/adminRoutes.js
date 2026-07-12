const express = require("express");
const router = express.router();

//mentioning there is a controller folder
const adminRoutes = require("../controllers/adminController");

//related controllers allocating to each routes
router.get("/login", adminController.showAdminLoginPage);
router.get("/dashboard", adminController.showDashboard);

//exporting routes to connect in server.js
module.exports = router;