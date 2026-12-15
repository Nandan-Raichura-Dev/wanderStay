const User=require("../models/user");
const validatePassword = require("../utils/validatePassword");


module.exports.renderSignUp=(req,res,next)=>{
    res.render("users/signup.ejs");
}

module.exports.signUp = async (req, res, next) => {
  try {
    let { username, email, password } = req.body;
    username = (username || "").trim();

    const missing = validatePassword(password);
    if (missing.length) {
      req.flash("error", "Password needs " + missing.join(", "));
      return res.redirect("/signup");
    }

    const newUser = new User({ email, username });
    const registeredUser = await User.register(newUser, password);
    req.login(registeredUser, (err) => {
      if (err) return next(err);
      req.flash("success", "User Registered Successfully");
      res.redirect("/listings");
    });
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/signup");
  }
};

module.exports.loginRender=(req,res)=>{
    res.render("users/login.ejs");
}

module.exports.login=async (req, res) => {
        req.flash("success", "Welcome back!");
       let redirectUrl=res.locals.redirectUrl ||"/listings";
       res.redirect(redirectUrl);
    }


module.exports.logout=(req,res,next)=>{
    req.logout((err)=>{
        if(err){
           return next(err);
        }
        req.flash("success","You are logged out");
        res.redirect("/listings");
    })
}