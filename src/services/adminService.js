const User = require("../models/userModels");
const bcrypt = require("bcrypt");


// GET ALL USERS + SEARCH

const getUsers = async (search = "") => {

    const users = await User.find({
        role: "user",
        name: {
            $regex: search,
            $options: "i"
        }
    });

    return users;
};


// ADD USER

const addUser = async (userData) => {

    const name = userData.name.trim();
    const email = userData.email.trim().toLowerCase();
    const password = userData.password;

    // Validation

    if (!name || !email || !password) {
        throw new Error("All fields are required");
    }

    // Check existing email

    const existingUser = await User.findOne({
        email
    });

    if (existingUser) {
        throw new Error("Email already exists");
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


// GET USER BY ID

const getUserById = async (userId) => {

    const user = await User.findById(userId);

    if (!user) {
        throw new Error("User not found");
    }

    return user;
};


// UPDATE USER

const updateUser = async (userId, userData) => {

    const name = userData.name.trim();
    const email = userData.email.trim().toLowerCase();
    const password = userData.password;

    // Check duplicate email
    // Exclude the current user

    const existingUser = await User.findOne({
        email,
        _id: {
            $ne: userId
        }
    });

    if (existingUser) {
        throw new Error("Email already exists");
    }

    const updateData = {
        name,
        email
    };

    // Update password only if provided

    if (password) {
        updateData.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await User.findByIdAndUpdate(
        userId,
        updateData,
        {
            returnDocument: "after"
        }
    );

    if (!updatedUser) {
        throw new Error("User not found");
    }

    return updatedUser;
};


// DELETE USER

const deleteUser = async (userId) => {

    const deletedUser = await User.findByIdAndDelete(userId);

    if (!deletedUser) {
        throw new Error("User not found");
    }

    return deletedUser;
};


// BLOCK USER

const blockUser = async (userId) => {

    const user = await User.findByIdAndUpdate(
        userId,
        {
            isBlocked: true
        },
        {
            returnDocument: "after"
        }
    );

    if (!user) {
        throw new Error("User not found");
    }

    return user;
};


// UNBLOCK USER

const unblockUser = async (userId) => {

    const user = await User.findByIdAndUpdate(
        userId,
        {
            isBlocked: false
        },
        {
            returnDocument: "after"
        }
    );

    if (!user) {
        throw new Error("User not found");
    }

    return user;
};


// ADMIN LOGIN

const loginAdmin = async (email, password) => {

    const normalizedEmail = email.trim().toLowerCase();

    const admin = await User.findOne({
        email: normalizedEmail,
        role: "admin"
    });

    if (!admin) {

        const error = new Error("Invalid email or password");

        error.code = "INVALID_CREDENTIALS";

        throw error;
    }

    const isMatch = await bcrypt.compare(
        password,
        admin.password
    );

    if (!isMatch) {

        const error = new Error("Invalid email or password");

        error.code = "INVALID_CREDENTIALS";

        throw error;
    }

    return admin;
};


module.exports = {
    getUsers,
    addUser,
    getUserById,
    updateUser,
    deleteUser,
    blockUser,
    unblockUser,
    loginAdmin
};