const Listing = require("./models/listing");

module.exports.isLoggedIn=(req,res,next)=>{
     if(!req.isAuthenticated()){
      req.session.redirectUrl=req.originalUrl;//stroing the url int seesionto be redirected// we will store it in the local becz the passport have right to change 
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