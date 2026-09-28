require("dotenv").config();

const express = require("express");
const path = require("path");
const session = require("express-session");
const methodOverride = require("method-override");

const connectDB = require("./src/config/db");

const userRoutes = require("./src/routes/userRoutes");
const adminRoutes = require("./src/routes/adminRoutes");

const noCache = require("./src/middlewares/cacheMiddleware");
const errorMiddleware = require("./src/middlewares/errorMiddleware");
const logger = require("./src/middlewares/loggerMiddleware");

const app = express();
const PORT = process.env.PORT;


// ===============================
// DATABASE
// ===============================

connectDB();

// ===============================
// LOGGER
// ===============================

app.use(logger);

// ===============================
// SESSION
// ===============================

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,

    cookie: {
        maxAge: 60 * 60 * 1000
    },

    rolling: true
}));


// ===============================
// VIEW ENGINE
// ===============================

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src", "views"));


// ===============================
// BODY PARSING
// ===============================

app.use(express.urlencoded({ extended: true }));
app.use(express.json());


// ===============================
// METHOD OVERRIDE
// ===============================

app.use(methodOverride("_method"));

// TODO:add character changes

// ===============================
// STATIC FILES
// ===============================

app.use(express.static(
    path.join(__dirname, "src", "public")
));


// ===============================
// CACHE CONTROL + GLOBAL LOCALS
// ===============================

app.use(noCache);


// ===============================
// ROUTES
// ===============================

app.use("/", userRoutes);
app.use("/admin", adminRoutes);


// ===============================
// 404 HANDLER
// ===============================

app.use((req, res) => {
    res.status(404).render("error/404");
});


// ===============================
// ERROR HANDLER
// ===============================

app.use(errorMiddleware);


// ===============================
// SERVER
// ===============================

app.listen(PORT, () => {
    console.log(`🚀 Server running on port: ${PORT}`);
});
