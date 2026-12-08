const express= require("express");
const router=express.Router({mergeParams:true});// this is to access the params from the parent route
const wrapAsync=require("../utils/wrapAsync");
const ExpressError=require("../utils/ExpressError");const Review=require("../models/review");
const Listing=require("../models/listing");
const {validateReview,isLoggedIn,isAuthor}=require("../middleware");






///reviews post route// using here slash only in the route becz we have applied the express routes
   router.post("/",isLoggedIn,validateReview,wrapAsync(async(req,res)=>{
      let listing=await Listing.findById(req.params.id);

      let newReview= new Review(req.body.review);//making new review object

      newReview.author=req.user._id;
    

      listing.reviews.push(newReview);

      await newReview.save();
      await listing.save();
  
       req.flash("success","Successfully added a new Review");
      res.redirect(`/listings/${listing.id}`)
   }));

   //delete review route

   router.delete("/:reviewId",isLoggedIn,isAuthor,wrapAsync(async(req,res)=>{
      let {id,reviewId} = req.params;

      await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});//find the Listing with this _id, and remove this id from its reviews[]array

     await Review.findByIdAndDelete(reviewId);

      req.flash("success","Successfully deleted a Review");

     res.redirect(`/listings/${id}`);

   }));

   module.exports=router;
