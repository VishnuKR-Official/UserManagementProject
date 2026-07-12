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

//adding debugging or test function for model working properly - check
const createTestUser = async (req, res) => {

    try {

        const newUser = new User({
            name: "John",
            email: "john@gmail.com",
            password: "123456",
            role: "user"
        });

        await newUser.save();

        res.send("Test User Created Successfully");

    } catch (error) {

        console.log(error);

        res.send(error.message);

    }

};
//exporting to connect controllers in routes files
module.exports = {
    showLoginPage,
    showSignupPage,
    showHomePage,
    //exporting test function
     createTestUser
};

