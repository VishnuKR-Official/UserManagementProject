//user login logic
const loadLogin = (req, res)=>{
    res.render("user/login");
};

//exporting to connect controllers in routes files
module.exports = {loadLogin};