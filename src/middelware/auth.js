const jwt = require("jsonwebtoken");
const User = require("../model/userModel");
const jwt_key = process.env.JWT_KEY;

function extractToken(req) {
    const auth=req.header('Authorization') || '';
    const [shceme,token]=auth.split(' ');
    if(shceme==='Bearer' && token) return token;

    return req.cookies?.token || req.header('x-auth-token') || null;
}

async function isLoggined(req, res, next) {
  try {
    const token =extractToken(req);
    if (!token) {
      req.flash("error", 'ابتدا وارد حساب خود شوید');
      return res.status(401).redirect("/api/auth/login");
    }
    const decoded = jwt.verify(token, jwt_key);
    if(!decoded){
        req.flash('error','توکن شما نامعتبر یا منقضی شده است');
        return res.status(401).redirect('/api/auth/login');
    }

    const userId = decoded._id || decoded.id;
    if (!userId) {
      req.flash("error", "توکن شما نامعتبر است");
      return res.status(401).redirect("/api/auth/login");
    }
    const user = await User.findById(userId).select('isAdmin username age email phoneNumber').lean();
    if (!user) {
      req.flash("error", "کاربری یافت نشد!");
      return res.status(401).redirect("/api/auth/login");
    }
    req.user = user;
    return next();
  } catch (err) {
    req.flash("error", 'خطای احراز هویت رخ داده است');
    return res.status(500).redirect("/api/auth/login");
  }
}

async function isAdmin(req, res, next) {
  const user = req.user;
  if(!user){
    req.flash('error','کاربری وجود ندارد');
    return res.status(401).redirect('/api/auth/login');
  } 
  if(!user.isAdmin){
    req.flash('error','دسترسی برای شما در این ادرس وجود ندارد');
    return res.status(403).redirect('/');
  }
  return next();
}

module.exports = { isLoggined,isAdmin };
