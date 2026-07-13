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

//placeholder for signup, login and logout page 
//below server - side validation done and updated signup to async
const signup = async(req, res) => {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
        return res.send("All fields are required");
    }

    if (password !== confirmPassword) {
        return res.send("Passwords do not match");
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.send("Email already registered");
    }
    res.send("Email is available");

    console.log(req.body);

    res.send("Validation Passed");
};

const login = (req, res) => {};

const logout = (req, res) => {};


//exporting to connect controllers in routes files
module.exports = {
    showLoginPage,
    showSignupPage,
    showHomePage,
    signup,
    login,
    logout

};

