//import mongoose
const mongoose = require("mongoose");
//creating schema
const userSchema = new mongoose.Schema(
    //adding fields
    {
        name: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true,
            unique: true
        },

        password: {
            type: String,
            required: true
        },

        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user"
        }
    },
    {
        timestamps: true
    }
);
//creating model
const User = mongoose.model("User", userSchema);
//exporting model
module.exports = User;