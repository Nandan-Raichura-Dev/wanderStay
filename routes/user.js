const express= require("express");
const router=express.Router({mergeParams:true});
const User=require("../models/user");
const passport = require("passport");
const wrapAsync=require("../utils/wrapAsync");

router.get("/signup",(req,res)=>{
    res.render("users/signup.ejs");
});

router.post("/signup",wrapAsync(async(req,res)=>{
    try{
    let {username,email,password}=req.body;
    const newUser= new User({email,username});
    const registerdUser= await User.register(newUser,password);
    console.log(registerdUser);
    req.flash("success","User Registered Successfully");
    res.redirect("/listings");

    }catch(err){
        req.flash("error",err.message);
        res.redirect("/signup");
    }
    
}));

router.get("/login",(req,res)=>{
    res.render("users/login.ejs");
});

router.post("/login",passport.authenticate("local", { failureRedirect: "/login", failureFlash: true }),
    (req, res) => {
        req.flash("success", "Welcome back!");
        res.redirect("/listings");
    }
);

module.exports=router;