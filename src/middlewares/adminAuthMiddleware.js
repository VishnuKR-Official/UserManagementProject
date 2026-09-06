//Protect the Admin Dashboard with an isAdminAuthenticated middleware so only logged-in admins can access /admin/dashboard.
const isAdminAuthenticated = (req, res, next) => {

    // Valid admin session
    if (req.session.admin) {
        return next();
    }

    // Normal user is logged in
    if (req.session.user) {
        return res.status(403).render("error/unauthorized");
    }

    // Nobody logged in / session expired
    return res.status(401).render("error/sessionExpired", {
        loginUrl: "/admin/login"
    });
};

module.exports = isAdminAuthenticated;