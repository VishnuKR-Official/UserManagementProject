const adminService = require("../services/adminService");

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
const showDashboard = async (req, res, next) => {

    try {

        const search = req.query.search || "";

        const users = await adminService.getUsers(search);

        res.render("admin/Dashboard", {
            users,
            search
        });

    } catch (error) {

        next(error);
    }
};

//controller for adding new user by admin (new user adding business logic)
const showAddUserPage = (req, res) => {
    res.render("admin/addUser");
};
//post add user page logic place holder
const addUser = async (req, res) => {

    try {

        await adminService.addUser(req.body);

        res.redirect("/admin/dashboard");

    } catch (error) {

        return res.render("admin/addUser", {
            error: error.message
        });
    }
};

//get user edit or update logics
const showEditUserPage = async (req, res, next) => {

    try {

        const user = await adminService.getUserById(
            req.params.id
        );

        res.render("admin/editUser", {
            user
        });

    } catch (error) {

        next(error);
    }
};

//post userEditPage logic
const updateUser = async (req, res, next) => {

    try {

        await adminService.updateUser(
            req.params.id,
            req.body
        );

        res.redirect("/admin/dashboard");

    } catch (error) {

        next(error);
    }
};

//user delete logic
const deleteUser = async (req, res, next) => {

    try {

        await adminService.deleteUser(
            req.params.id
        );

        res.redirect("/admin/dashboard");

    } catch (error) {

        next(error);
    }
};
//blocking and unblocking user

const blockUser = async (req, res, next) => {

    try {

        await adminService.blockUser(
            req.params.id
        );

        res.redirect("/admin/dashboard");

    } catch (error) {

        next(error);
    }
};


const unblockUser = async (req, res, next) => {

    try {

        await adminService.unblockUser(
            req.params.id
        );

        res.redirect("/admin/dashboard");

    } catch (error) {

        next(error);
    }
};

// login logic of admin

const login = async (req, res, next) => {

    try {

        res.set(
            "Cache-Control",
            "no-store, no-cache, must-revalidate, private"
        );

        const { email, password } = req.body;

        const admin = await adminService.loginAdmin(
            email,
            password
        );

        req.session.admin = admin._id;

        res.redirect("/admin/dashboard");

    } catch (error) {

        if (error.code === "INVALID_CREDENTIALS") {
            return res.status(401).render("admin/login", {
                error: "Invalid email or password"
            });
        }

        next(error);
    }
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