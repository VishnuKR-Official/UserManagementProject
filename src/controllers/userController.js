//importing the model
const User = require("../models/userModels");
//user login logic
const showLoginPage = (req, res) => {
    res.render("user/login");
};
//user Signup logic
const showSignupPage = (req, res) => {
    res.render("user/signup");
};
//user home logic
const showHomePage = (req, res) => {
    res.render("user/home");
};


//exporting to connect controllers in routes files
module.exports = {
    showLoginPage,
    showSignupPage,
    showHomePage,
    
};

