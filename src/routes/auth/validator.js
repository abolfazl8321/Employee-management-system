const expressValidator = require("express-validator");
const check = expressValidator.check;

module.exports = new class {
  registerValidation() {
    return [
      check("username")
        .notEmpty()
        .withMessage("لطفا این نام و نام خانوادگی خود را به درستی وارد نمایید")
        .isLength({ min: 6 })
        .withMessage("نام و نام خانوادگی باید حداقل ۶ کاراکتر باشد"),
      check("email")
        .isEmail()
        .notEmpty()
        .withMessage("لطفا ایمیل خورد را به درستی وارد نمایید"),
      check("phoneNumber")
        .notEmpty()
        .withMessage("لطفا شماره تلفن خود را وارد نمایید")
        .isLength({ min: 11, max: 11 })
        .withMessage("شماره تلفن باید دقیقاً ۱۱ رقم باشد")
        .bail()
        .matches(/^09\d{9}$/)
        .withMessage("شماره موبایل باید با 09 شروع شود و ۱۱ رقم باشد"),
      check("age")
        .notEmpty()
        .withMessage("لطفا سن خود را به درستی وارد نمایید "),
      check("isAdmin")
        .notEmpty()
        .withMessage("لطفا نوع حساب کاربری خود را وارد نمایید"),
      check("password")
        .notEmpty()
        .withMessage("لطفا رمز عبور خود را وارد نمایید")
        .isLength({ min: 8 })
        .withMessage("رمز عبور باید حداقل ۸ کاراکتر باشد"),
    ];
  }
  loginValidation() {
    return [
      check("email")
        .isEmail()
        .notEmpty()
        .withMessage("لطفا ایمیل خورد را به درستی وارد نمایید"),
      check("password")
        .notEmpty()
        .withMessage("لطفا رمز عبور خود را وارد نمایید")
        .isLength({ min: 8 })
        .withMessage("رمز عبور باید حداقل ۸ کاراکتر باشد"),
    ];
  }
};
