const User = require("../models/userModels");
const bcrypt = require("bcrypt");

//admin login page template fetching logic
const showAdminLoginPage = (req, res) => {
    res.render("admin/login");
};
//admin dashboard fetching logic
const showDashboard = async(req, res) => {
     const search = req.query.search || "";

    const users = await User.find({
        role: "user",
        name: { $regex: search, $options: "i" }
    });
    res.render("admin/Dashboard", { users });
};

// login logic of admin

const login = async (req, res) => {

    const { email, password } = req.body;

    const admin = await User.findOne({ email, role: "admin" });
    console.log(admin);
    if (!admin) {
        return res.send("Invalid Admin");
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
        return res.send("Invalid Admin");
    }

    req.session.admin = admin._id;

    res.redirect("/admin/dashboard");
};
//admin logout logic
const logout = (req, res) => {

    req.session.destroy((err) => {

        if (err) {
            return res.send("Logout failed");
        }

        res.redirect("/admin/login");
    });

};
//exporting to connect controllers in routes files
module.exports = {
    showAdminLoginPage,
    showDashboard,
    login,
    logout
};