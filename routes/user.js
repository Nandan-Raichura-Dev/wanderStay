const express= require("express");
const router=express.Router({mergeParams:true});
const User=require("../models/user");
const passport = require("passport");
const wrapAsync=require("../utils/wrapAsync");
const {savedRedirectUrl}=require("../middleware")
// all  this signup and login or logout are the function of the authentication
const reviewControllers=require("../controllers/user");

router.get("/signup",reviewControllers.renderSignUp);

//signup
router.post("/signup",wrapAsync(reviewControllers.signUp));

router.get("/login",reviewControllers.loginRender);

//login route
router.post("/login",savedRedirectUrl,passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }),
   reviewControllers.login
);

//logout
router.get("/logout",reviewControllers.logout);

module.exports=router;