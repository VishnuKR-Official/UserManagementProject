const bcrypt = require("bcrypt");
const User = require("../models/userModels");


const getUserById = async (userId) => {

    const user = await User.findById(userId);

    return user;
};


const signupUser = async (userData) => {

    const name = userData.name.trim();
    const email = userData.email.trim().toLowerCase();
    const password = userData.password;
      const confirmPassword = userData.confirmPassword;


    // Validation

    if (!name || !email || !password || !confirmPassword) {
        throw new Error("All fields are required");
    }


    if (password !== confirmPassword) {
        throw new Error("Passwords do not match");
    }


    // Check existing user

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        throw new Error("Email already registered");
    }


    // Hash password

    const hashedPassword = await bcrypt.hash(password, 10);


    // Create user

    const newUser = await User.create({
        name,
        email,
        password: hashedPassword,
        role: "user"
    });


    return newUser;
};


const loginUser = async (email, password) => {

    const user = await User.findOne({ email });


 // Email validation
    if (!user) {
        const error = new Error("Email not registered");
        error.code = "INVALID_EMAIL";
        throw error;
    }

    if (user.isBlocked) {
        const error = new Error(
            "Your account has been blocked by the administrator."
        );

        error.code = "USER_BLOCKED";

        throw error;
    }


    // Compare password or

    // Password validation
    const isMatch = await bcrypt.compare(
        password,
        user.password
    );

    if (!isMatch) {
        const error = new Error("Incorrect password");
        error.code = "INVALID_PASSWORD";
        throw error;
    }



    // Update login time

    const currentLogin = new Date();

    user.lastLogin = user.loginTime;

    user.loginTime = currentLogin;

    await user.save();


    return user;
};


const checkUserStatus = async (userId) => {

    const user = await User.findById(userId);


    if (!user) {

        const error = new Error(
            "Your account no longer exists."
        );

        error.code = "USER_NOT_FOUND";

        throw error;
    }


    if (user.isBlocked) {

        const error = new Error(
            "Your account has been blocked by the administrator."
        );

        error.code = "USER_BLOCKED";

        throw error;
    }


    return user;
};

//account deletion by user logic
const deleteAccount = async (userId) => {

    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
        throw new Error("User not found");
    }

    return deletedUser;
};

module.exports = {
    getUserById,
    signupUser,
    loginUser,
    checkUserStatus,
    deleteAccount
};