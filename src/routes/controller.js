const autoBind = require("auto-bind");
const { validationResult } = require("express-validator");
const User=require('./../model/userModel');
module.exports = class {
  constructor() {
    this.User=User;
    autoBind(this);
  }

  validationBody(req, res) {
    const result = validationResult(req);
    if (!result.isEmpty()) {
      const error = result.array();
      const messages = error.forEach((err) => messages.push(err.msg));
      res.status(400).render("err/err", {
        message: "validation Result",
        data: messages,
      });
      return false;
    }
    return true;
  }
  validation(req, res, next) {
    if (!this.validationBody(req, res)) {
      return;
    }
    next();
  }
  response({
    res,
    message = null,
    code = 200,
    title = null,
    view = null,
    data = {},
  }) {
    return res.status(code).render(view, {
      res,
      message,
      code,
      title,
      data,
      user:res.req?.user || null,
      messages: {
        success: res.locals.success || [],
        error: res.locals.error || []
      }
    });
  }
};
