const express= require("express");
const router=express.Router({mergeParams:true});// this is to access the params from the parent route
const wrapAsync=require("../utils/wrapAsync");
const ExpressError=require("../utils/ExpressError");
const {reviewSchema} = require("../schema");
const Review=require("../models/review");
const Listing=require("../models/listing");


//validation middleware forr revieww
const validateReview=(req,res,next)=>{
   let {error}=reviewSchema.validate(req.body);// validate the data from the form

      

      if(error){
         let errMsg=error.details.map(el=>el.message).join(",");// this will join all the error messages in a single string
         throw new ExpressError(400, errMsg);
      }else{
         next();
      }
 }



///reviews post route// using here slash only in the route becz we have applied the express
   router.post("/",validateReview,wrapAsync(async(req,res)=>{
      let listing=await Listing.findById(req.params.id);

      let newReview= new Review(req.body.review);//making new review object

      listing.reviews.push(newReview);

      await newReview.save();
      await listing.save();
      console.log("review added");
       req.flash("success","Successfully added a new Review");
      res.redirect(`/listings/${listing.id}`)
   }));

   //delete review route

   router.delete("/:reviewId",wrapAsync(async(req,res)=>{
      let {id,reviewId} = req.params;

      await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewId}});//find the Listing with this _id, and remove this id from its reviews[]array

     await Review.findByIdAndDelete(reviewId);

      req.flash("success","Successfully deleted a Review");

     res.redirect(`/listings/${id}`);

   }));

   module.exports=router;
