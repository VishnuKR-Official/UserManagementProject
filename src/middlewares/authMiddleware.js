const User = require("../models/userModels");

const isAuthenticated = async (req, res, next) => {

    res.set(
        "Cache-Control",
        "no-store, no-cache, must-revalidate, private"
    );

    if (!req.session.user) {
        return res.redirect("/");
    }

    const user = await User.findById(req.session.user);

    if (!user) {
        req.session.destroy(() => {});
        return res.redirect("/");
    }

    if (user.isBlocked) {
        req.session.destroy(() => {});
        return res.redirect("/blocked");
    }

    next();
};

module.exports = isAuthenticated;