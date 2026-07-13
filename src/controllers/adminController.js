//admin login page template fetching logic
const showAdminLoginPage = (req, res)=>{
    res.render("admin/login");
};
//admin dashboard fetching logic
const showDashboard = (req, res)=>{
    res.render("admin/Dashboard");
};

//placeholders for login, logout

const login = (req, res) => {};

const logout = (req, res) => {};
//exporting to connect controllers in routes files
module.exports = {
    showAdminLoginPage,
    showDashboard,
    login,
    logout
};