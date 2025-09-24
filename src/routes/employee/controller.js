const Controller = require("../controller");

module.exports = new (class extends Controller {
  dashboard(req,res){
    const user = req.user;
    this.response({
      res,
      message:'صفحه داشبورد کارمند',
      title: "داشبورد کارمند | سامانه مدیریت کارکنان",
      view:'employee/dashboard',
      data: { user }
    })
  }
})();
