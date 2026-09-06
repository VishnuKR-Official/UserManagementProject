const express = require("express");
const router = express.Router();

//(module import)
//mentioning there is a controller folder
const adminController = require("../controllers/adminController");
////mentioning there is a admin authentication middleware folder 
const isAdminAuthenticated = require("../middlewares/adminAuthMiddleware");

//related controllers allocating to each routes or Display pages
router.get("/login", adminController.showAdminLoginPage);
router.get("/dashboard", isAdminAuthenticated, adminController.showDashboard);

// Form Submission
router.post("/login", adminController.login);

// Logout
router.get("/logout", adminController.logout);

// routes for page add new user
router.get("/add-user", isAdminAuthenticated, adminController.showAddUserPage);
router.post("/add-user", isAdminAuthenticated, adminController.addUser);

//user edit or update routes
router.get("/edit-user/:id", isAdminAuthenticated, adminController.showEditUserPage);
router.put("/edit-user/:id", isAdminAuthenticated, adminController.updateUser);

//adding user delete routes
router.delete("/delete-user/:id", isAdminAuthenticated, adminController.deleteUser);
//user blocking and unblocking 
router.get(
    "/block-user/:id",
    isAdminAuthenticated,
    adminController.blockUser
);

router.get(
    "/unblock-user/:id",
    isAdminAuthenticated,
    adminController.unblockUser
);

//exporting routes to connect in server.js
module.exports = router;