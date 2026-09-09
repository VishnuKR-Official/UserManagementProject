const userService = require("../services/userService");


// USER LOGIN PAGE

const showLoginPage = (req, res) => {

    if (req.session.user) {
        return res.redirect("/home");
    }

    res.set(
        "Cache-Control",
        "no-store, no-cache, must-revalidate, private"
    );

    const success = req.session.success;
     delete req.session.success;

    res.render("user/login", {
        email: "",
        emailError: "",
        passwordError: "",
        success: req.session.success || ""
    });
   


};


// USER SIGNUP PAGE

const showSignupPage = (req, res) => {

    res.render("user/signup");
};


// USER HOME PAGE

const showHomePage = async (req, res, next) => {

    try {

        const user = await userService.getUserById(
            req.session.user
        );

        res.render("user/home", {
            user
        });

    } catch (error) {

        next(error);
    }
};


// USER SIGNUP

const signup = async (req, res) => {

    try {

        const user = await userService.signupUser(req.body);

        //logging
        console.log(`User signup successful: ${user.email}`);

        req.session.success = "Account created successfully. Please login.";

        res.redirect("/");

    } catch (error) {

        res.render("user/signup", {
            error: error.message
        });
    }
};


// USER LOGIN

const login = async (req, res) => {

    try {

        res.set(
            "Cache-Control",
            "no-store, no-cache, must-revalidate, private"
        );

        const { email, password } = req.body;


        const user = await userService.loginUser(
            email,
            password
        );


        req.session.user = user._id;


        res.redirect("/home");


    } catch (error) {
        if (error.code === "INVALID_EMAIL") {
            return res.render("user/login", {
                email: req.body.email,
                emailError: error.message,
                passwordError: "",
                 success: ""
            });
        }

        if (error.code === "INVALID_PASSWORD") {
            return res.render("user/login", {
                email: req.body.email,
                emailError: "",
                passwordError: error.message,
                 success: ""
            });
        }
      return res.render("user/login", {
        email: req.body.email,
        emailError: "",
        passwordError: "",
        success: ""
    });
    }
};


// USER LOGOUT

const logout = (req, res) => {

    req.session.destroy((err) => {

        if (err) {
            return res.send("Logout failed");
        }

        res.redirect("/");
    });
};

//USER ACCOUNT DELETE

const deleteAccount = async (req, res, next) => {

    try {

        await userService.deleteAccount(req.session.user);

        req.session.destroy((err) => {

            if (err) {
                return next(err);
            }

            res.status(410).render("error/accountDeleted");
        });

    } catch (error) {
        next(error);
    }
};


// CHECK USER STATUS

const checkUserStatus = async (req, res, next) => {

    try {

        if (!req.session.user) {

            return res.status(401).json({
                blocked: true,
                message: "Your session has expired."
            });
        }


        await userService.checkUserStatus(
            req.session.user
        );


        return res.status(200).json({
            blocked: false
        });


    } catch (error) {

        if (
            error.code === "USER_NOT_FOUND"
        ) {

            return res.status(401).json({
                blocked: true,
                message: error.message
            });
        }


        if (
            error.code === "USER_BLOCKED"
        ) {

            return res.status(403).json({
                blocked: true,
                message: error.message
            });
        }


        next(error);
    }
};


module.exports = {
    showLoginPage,
    showSignupPage,
    showHomePage,
    signup,
    login,
    logout,
    checkUserStatus,
    deleteAccount
};