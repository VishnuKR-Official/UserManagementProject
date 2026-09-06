const User = require("../models/userModels");

const isAuthenticated = async (req, res, next) => {

    try {

        // No session
        if (!req.session.user) {
            return res.status(401).render("error/sessionExpired", {
                loginUrl: "/"
            });
        }

        // Find account
        const user = await User.findById(req.session.user);

        // Account deleted
        if (!user) {

            req.session.destroy(() => { });

            return res.status(410).render("error/accountDeleted");
        }

        // Account blocked
        if (user.isBlocked) {

            req.session.destroy(() => { });

            return res.redirect("/blocked");
        }

        next();

    } catch (error) {

        next(error);

    }
};

module.exports = isAuthenticated;