const express= require("express");
const router=express.Router({mergeParams:true});// this is to access the params from the parent route
const wrapAsync=require("../utils/wrapAsync");
const ExpressError=require("../utils/ExpressError");const Review=require("../models/review");
const Listing=require("../models/listing");
const {validateReview,isLoggedIn,isAuthor}=require("../middleware");
const reviewController=require("../controllers/reviews");






///reviews post route// using here slash only in the route becz we have applied the express routes
   router.post("/",isLoggedIn,validateReview,wrapAsync(reviewController.createReview));

   //delete review route

   router.delete("/:reviewId",isLoggedIn,isAuthor,wrapAsync(reviewController.deleteReviews));

   module.exports=router;
