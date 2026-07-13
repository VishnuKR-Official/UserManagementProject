//Protect the Admin Dashboard with an isAdminAuthenticated middleware so only logged-in admins can access /admin/dashboard.
const isAdminAuthenticated = (req, res, next) => {

    if (req.session.admin) {
        return next();
    }

    res.redirect("/admin/login");
};

module.exports = isAdminAuthenticated;