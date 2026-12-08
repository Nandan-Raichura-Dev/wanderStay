const Listing=require("../models/listing");

module.exports.index =async(req,res)=>{// id is supplied form here to all other routes
    const allListings=await Listing.find({});// fetchin from the db
    res.render("listings/index.ejs",{allListings});
 }

 module.exports.renderNewForm=(req,res)=>{
     res.render("listings/new.ejs");
 }

 module.exports.showListing=async(req,res)=>{
        let {id}=req.params;
        const listing=await Listing.findById(id).populate({path:"reviews",populate:{
        path:"author"
        },}).populate("owner");// this will populate the reviews in the listing
        if(!listing){
        req.flash("error","Cannot find that listing");
        return res.redirect("/listings"); 
        }

        res.render("listings/show.ejs",{listing});
  }

  module.exports.createListing=async (req,res,next)=>{// when the call will made to this route , lisiting will be first validated
         
         const newListing= new Listing(req.body.listing);// creates the new instance
         newListing.owner=req.user._id;
         await newListing.save();
         req.flash("success","Successfully added a new listing");
         res.redirect("/listings");
        
   }

   module.exports.renderEditForm=async(req,res)=>{
          let {id}=req.params;
          const listing=await Listing.findById(id);
          if(!listing){
          req.flash("error","Cannot find that listing");
          return res.redirect("/listings"); 
         }
          res.render("listings/edit.ejs",{listing});
    
    }

    module.exports.updateListing=async(req,res)=>{
     
        let {id}=req.params;
        await Listing.findByIdAndUpdate(id,{...req.body.listing});//...req.body.listing , this will deconstruct the object form the edit.ejs
        req.flash("success","Successfully edited the listing");
        res.redirect(`/listings/${id}`);
        }

    
        module.exports.deleteListing=async(req,res)=>{
        let {id}=req.params;
        await Listing.findByIdAndDelete(id);
        req.flash("success","Successfully deleted a listing");
        res.redirect("/listings");
    }