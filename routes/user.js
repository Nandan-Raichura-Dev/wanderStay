const express= require("express");
const router=express.Router({mergeParams:true});
const User=require("../models/user");
const passport = require("passport");
const wrapAsync=require("../utils/wrapAsync");
const {savedRedirectUrl}=require("../middleware")
// all  this signup and login or logout are the function of the authentication

router.get("/signup",(req,res,next)=>{
    res.render("users/signup.ejs");
});

//signup
router.post("/signup",wrapAsync(async(req,res,next)=>{
    try{
    let {username,email,password}=req.body;
    const newUser= new User({email,username});
    const registerdUser= await User.register(newUser,password);
    //console.log(registerdUser);
    req.login(registerdUser,(err)=>{
        if(err){
            return next(err);
        }
         req.flash("success","User Registered Successfully");
        res.redirect("/listings");

    })
   
    }catch(err){
        req.flash("error",err.message);
        res.redirect("/signup");
    }
    
}));

router.get("/login",(req,res)=>{
    res.render("users/login.ejs");
});

//login route
router.post("/login",savedRedirectUrl,passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }),
   async (req, res) => {
        req.flash("success", "Welcome back!");
       let redirectUrl=res.locals.redirectUrl ||"/listings";
       res.redirect(redirectUrl);
    }
);

//logout
router.get("/logout",(req,res,next)=>{
    req.logout((err)=>{
        if(err){
           return next(err);
        }
        req.flash("success","You are logged out");
        res.redirect("/listings");
    })
});

module.exports=router;