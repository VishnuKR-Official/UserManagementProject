//importing bcrypt
const bcrypt = require("bcrypt");
//importing the model
const User = require("../models/userModels");

//user login logic
const showLoginPage = (req, res) => {

    // User is already logged in
    if (req.session.user) {
        return res.redirect("/home");
    }

    res.set(
        "Cache-Control",
        "no-store, no-cache, must-revalidate, private"
    );

    res.render("user/login", { error: null });
};
//user Signup logic
const showSignupPage = (req, res) => {
    res.render("user/signup");
};
//user home logic
const showHomePage = async (req, res) => {
    const user = await User.findById(req.session.user);
    res.render("user/home", { user });
};

//placeholder for signup, login and logout page 

//below server - side validation done and updated signup to async logic (post sign up logic)
const signup = async (req, res) => {
    const { name, email, password, confirmPassword } = req.body;

    if (!name || !email || !password || !confirmPassword) {
        return res.send("All fields are required");
    }

    if (password !== confirmPassword) {
        return res.send("Passwords do not match");
    }
    //Checking if the email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.send("Email already registered");
    }
    //password hashed
    const hashedPassword = await bcrypt.hash(password, 10);//10 → The salt rounds (cost factor). Higher = more secure but slower. 10 is the common recommended value.,,,bcrypt.hash() → Converts password entered by user into a secure encrypted hash before saving..

    await User.create({ //This creates a new document in the users collection.   User.create() → Saves the new user in MongoDB.
        name,
        email,
        password: hashedPassword,
        role: "user"
    });

    res.redirect("/");
};
//post login logic
const login = async (req, res) => {
 res.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (user && user.isBlocked) {
        return res.render("user/login", {
            error: "Your account has been blocked by the administrator."
        });
    }
    if (!user) {
        return res.render("user/login", {
            error: "Invalid email or password"
        });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        
        return res.render("user/login", {
            error: "Invalid email or password"
        });
    }

    req.session.user = user._id;

    res.redirect("/home");
};
//logout logic
const logout = (req, res) => {

    req.session.destroy((err) => {

        if (err) {
            return res.send("Logout failed");
        }

        res.redirect("/");
    });

};


const checkUserStatus = async (req, res) => {

    if (!req.session.user) {
        return res.status(401).json({
            blocked: true,
            message: "Your session has expired."
        });
    }

    const user = await User.findById(req.session.user);

    if (!user) {
        return res.status(401).json({
            blocked: true,
            message: "Your account no longer exists."
        });
    }

    if (user.isBlocked === true) {
        return res.status(403).json({
            blocked: true,
            message: "Your account has been blocked by the administrator."
        });
    }

    return res.status(200).json({
        blocked: false
    });
};



//exporting to connect controllers in routes files
module.exports = {
    showLoginPage,
    showSignupPage,
    showHomePage,
    signup,
    login,
    logout,
    checkUserStatus

};

