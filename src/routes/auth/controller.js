require('dotenv').config();
const Controller = require("../controller");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const jwt_key = process.env.JWT_KEY ;

module.exports = new (class extends Controller {
  registerPage(req, res) {
    if (req.user) {
      return res.redirect("/api/employee/dashboard");
    }
    this.response({
      res,
      message: "صفحه ثبت نام",
      title: "ثبت نام | سامانه مدیریت کارکنان",
      view: "auth/register",
    });
  }
  async register(req, res) {
    const { username, email, password, isAdmin, phoneNumber, age } = req.body;
    try {
      const normalizedEmail = (email || "").trim().toLowerCase();
      const normalizedUsername = (username || "").trim();
      const normalizedPhonenumber = (phoneNumber || "").trim();
      const user = await this.User.findOne({
        $or: [{ email: normalizedEmail }, { username: normalizedUsername }],
      });
      if (user) {
        req.flash(
          "error",
          "کاربری با این ایمیل یا نام کاربری قبلا ثبت نام کرده است"
        );
        return res.status(400).redirect("/api/auth/register");
      }
      const hashingPassword = await bcrypt.hash(password, 10);
      const newUser = await this.User.create({
        username: normalizedUsername,
        email: normalizedEmail,
        password: hashingPassword,
        isAdmin,
        age,
        phoneNumber: normalizedPhonenumber,
      });
      
      // Create JWT token for auto-login after registration
      const token = jwt.sign({ id: newUser._id }, jwt_key, {
        expiresIn: '30d',
      });

      res.cookie("token", token, { httpOnly: true, sameSite: "lax" ,maxAge: 86400000});
      req.flash("success", `${username} با موفقیت ثبت نام کردید`);
      res.status(200).redirect("/api/employee/dashboard");
    } catch (err) {
      if (err && err.code === 11000) {
        const fields = Object.keys(err.keyPattern || {});
        const dupField = fields[0] || "اطلاعات";
        const dupValue =
          dupField && err.keyValue ? err.keyValue[dupField] : undefined;

        const msg =
          dupValue !== undefined
            ? `${dupField} «${dupValue}» قبلاً ثبت شده است.`
            : `${dupField} وارد شده قبلاً ثبت شده است.`;
        req.flash("error", msg);
        return res.status(303).redirect("/api/auth/register");
      }

      // Handle other errors
      req.flash(
        "error",
        "خطایی در ثبت نام رخ داده است. لطفاً دوباره تلاش کنید."
      );
      return res.status(500).redirect("/api/auth/register");
    }
  }
  loginPage(req, res) {
    // If user is already logged in, redirect to dashboard
    if (req.user) {
      return res.redirect("/api/employee/dashboard");
    }
    
    this.response({
      res,
      message: "صفحه ورود",
      title: "ورود | سامانه مدیریت کارکنان",
      view: "auth/login",
    });
  }
  async login(req, res) {
    const { email, password } = req.body;
    const normalizedEmail = (email || "").trim().toLowerCase();
    const existUser = await this.User.findOne({ email: normalizedEmail });
    if (!existUser) {
      req.flash("error", "کاربری با ایمیل مورد نظر وجود ندارد");
      return res.status(400).redirect("/api/auth/login");
    }
    const isPassword = await bcrypt.compare(password, existUser.password);
    if (!isPassword) {
      req.flash("error", "رمز عبور شما درست نیست");
      return res.status(400).redirect("/api/auth/login");
    }
    const token = jwt.sign({ id: existUser._id }, jwt_key, {
      expiresIn: '30d',
    });

    res.cookie("token", token, { httpOnly: true, sameSite: "lax" ,maxAge: 86400000});
    req.flash("success", "با موفقیت وارد سیستم شدید");
    return res.status(200).redirect("/api/employee/dashboard");
  }
  
  logout(req, res) {
    res.clearCookie("token");
    req.flash("success", "با موفقیت از سیستم خارج شدید");
    return res.status(200).redirect("/");
  }
})();
