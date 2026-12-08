const Listing = require("./models/listing");
const Review = require("./models/review");
const {listingSchema,reviewSchema} = require("./schema");
const ExpressError=require("./utils/ExpressError");

module.exports.isLoggedIn=(req,res,next)=>{
     if(!req.isAuthenticated()){
      if(req.method==="GET"){// redirect only supports get urls 
      req.session.redirectUrl=req.originalUrl;//stroing the url int seesionto be redirected// we will store it in the local becz the passport have right to change 
      }else if(req.params.id){
       // for POST/PUT/DELETE, go back to the listing page instead
            req.session.redirectUrl = `/listings/${req.params.id}`;
      }
         req.flash("error","You must be logged in to do this opreation!");
        return res.redirect("/login");
      }
      next();
}

module.exports.savedRedirectUrl=(req,res,next)=>{
      if(req.session.redirectUrl){// if it exist we save it si we can make our user redirect to that page(not home page)
        res.locals.redirectUrl=req.session.redirectUrl;
      }
      next();
}

module.exports.isOwner =async(req,res,next)=>{
       let { id } = req.params;
       let listing = await Listing.findById(id);
        if (!listing) {
        req.flash("error", "Cannot find that listing");
        return res.redirect("/listings");
    }
    if (!listing.owner.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the owner of this listing");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

module.exports.validateListing=(req,res,next)=>{
   let {error}=listingSchema.validate(req.body);// validate the data from the form

      
      if(error){
         let errMsg=error.details.map(el=>el.message).join(",");// this will join all the error messages in a single string

         throw new ExpressError(400, errMsg);
      }else{
         next();
      }
 };

 module.exports.validateReview=(req,res,next)=>{
    let {error}=reviewSchema.validate(req.body);// validate the data from the form
 
       
 
       if(error){
          let errMsg=error.details.map(el=>el.message).join(",");// this will join all the error messages in a single string
          throw new ExpressError(400, errMsg);
       }else{
          next();
       }
  }

  module.exports.isAuthor=async(req,res,next)=>{
let {id,reviewId}=req.params;
let review=await Review.findById(reviewId);

if (!review) {
        req.flash("error", "Review not found");
        return res.redirect(`/listings/${id}`);
    }

if(!review.author.equals(res.locals.currUser._id)){
   req.flash("error","You are not author of this Review");
   return res.redirect(`/listings/${id}`);
}


   next();
  };