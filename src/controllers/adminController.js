const User = require("../models/userModels");
const bcrypt = require("bcrypt");

//admin login page template fetching logic
const showAdminLoginPage = (req, res) => {

    // Admin is already logged in
    if (req.session.admin) {
        return res.redirect("/admin/dashboard");
    }

    res.set(
        "Cache-Control",
        "no-store, no-cache, must-revalidate, private"
    );

    res.render("admin/login", { error: null });
};
//admin dashboard fetching logic
const showDashboard = async (req, res) => {
    const search = req.query.search || "";

    const users = await User.find({
        role: "user",
        name: { $regex: search, $options: "i" }
    });
   res.render("admin/Dashboard", {
    users,
    search
});
};

//controller for adding new user by admin (new user adding business logic)
const showAddUserPage = (req, res) => {
    res.render("admin/addUser");
};
//post add user page logic place holder
const addUser = async (req, res) => {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
        return res.send("All fields are required");
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.send("Email already exists");
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({
        name,
        email,
        password: hashedPassword,
        role: "user"
    });
    res.redirect("/admin/dashboard");
};

//get user edit or update logics
const showEditUserPage = async (req, res) => {

    const user = await User.findById(req.params.id);

    res.render("admin/editUser", { user });
};

//post userEditPage logic
const updateUser = async (req, res) => {

    const { name, email, password } = req.body;

    const updateData = { name, email };

    if (password) {
        updateData.password = await bcrypt.hash(password, 10);
    }

    await User.findByIdAndUpdate(req.params.id, updateData);

    res.redirect("/admin/dashboard");
};

//user delete logic
const deleteUser = async (req, res) => {

    await User.findByIdAndDelete(req.params.id);

    res.redirect("/admin/dashboard");
};

//blocking and unblocking user

const blockUser = async (req, res) => {

    await User.findByIdAndUpdate(req.params.id, {
        isBlocked: true
    });

    res.redirect("/admin/dashboard");
};

const unblockUser = async (req, res) => {

    await User.findByIdAndUpdate(req.params.id, {
        isBlocked: false
    });

    res.redirect("/admin/dashboard");
};

// login logic of admin

const login = async (req, res) => {
 res.set("Cache-Control", "no-store, no-cache, must-revalidate, private");
    const { email, password } = req.body;

    const admin = await User.findOne({ email, role: "admin" });

    if (!admin) {
        return res.status(403).render("error/unauthorized");
    }

    const isMatch = await bcrypt.compare(password, admin.password);

    if (!isMatch) {
        return res.status(403).render("error/unauthorized");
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
    showAddUserPage,
    addUser,
    showEditUserPage,
    updateUser,
    deleteUser,
    blockUser,
    unblockUser,
    login,
    logout

};