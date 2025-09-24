const express = require("express");
const app = express();
const morgan = require("morgan");
const mongoose = require("mongoose");
const methodOverride = require("method-override");
const cookieParser = require("cookie-parser");
const debug = require("debug")("app:main");
const flash = require("connect-flash");
const session = require("express-session");
const RouterHandeling = require("./src/routes/RouterHandeling");
const errhandler = require("./src/middelware/error");
require("dotenv").config();

const dbUri = process.env.DBURI || undefined;
const port = process.env.PORT || 3000;
const session_secret = process.env.SESSION_SECRET || undefined;

mongoose
  .connect(dbUri)
  .then(() => {
    debug("connection with database is good");
  })
  .catch(() => {
    debug("connetion with database is lost");
  });

app.use(flash());
app.set("view engine", "ejs");
app.use(morgan("tiny"));
app.use(methodOverride("_method"));
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
  session({
    secret: session_secret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      // secure: true, // روی HTTPS فعال کن
      maxAge: 1000 * 60 * 60 * 24 * 30,
    },
  })
);

app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  res.locals.error = req.flash("error");
  next();
});

app.get("/", (req, res) => {
  res.status(200).render("home/home", { 
    title: "سامانه مدیریت کارکنان",
    user: null,
    messages: {
      success: res.locals.success || [],
      error: res.locals.error || []
    }
  });
});

app.use("/api", RouterHandeling);
app.use(errhandler.error404);
app.use(errhandler.error500);

app.listen(port, () => {
  debug(`server is running on port ${port}`);
});
