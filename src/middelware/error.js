module.exports = new (class {
  error500(err, req, res, next) {
    if (req.headersSent) return next(err);
    res.status(500).render("err/handlerError", {
      title: "سامانه مدیریت کارمندان",
      message: "مشکلی در سرور رخ داده است لطفا بعدا امتحان کنید",
      status: 500,
    });
  }
  error404(req, res) {
    return res.status(404).render("err/handlerError", {
      title: "سامانه مدیریت کارمندان",
      message: "صفحه مورد نظر یافت نشد",
      status: 404,
    });
  }
})();
