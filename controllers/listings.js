const Listing=require("../models/listing");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken= process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });
const categories = require("../utils/categories");
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");


module.exports.index = async (req, res) => {
  let category = typeof req.query.category === "string" ? req.query.category : "";
  if (!categories.some((c) => c.name === category)) category = "";

  const q = typeof req.query.q === "string" ? req.query.q.trim().slice(0, 60) : "";

  const filter = {};
  if (category) filter.category = category;
  if (q) {
    const rx = new RegExp(escapeRegex(q), "i");
    filter.$or = [{ title: rx }, { location: rx }, { country: rx }];
  }

  const allListings = await Listing.find(filter);
  res.render("listings/index.ejs", { allListings, category, q });
};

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
        let response=await geocodingClient.forwardGeocode({
            query: req.body.listing.location,
            limit: 1
            })
            .send();

            if (!response.body.features.length) {
            req.flash("error", "Could not find that location. Try a more specific one.");
            return res.redirect("/listings/new");
          }
        
        
         const newListing= new Listing(req.body.listing);// creates the new instance
         newListing.owner=req.user._id;
          newListing.geometry = response.body.features[0].geometry;

        if (req.file) {
            newListing.image = { url: req.file.path, filename: req.file.filename };
        }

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
        let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});//...req.body.listing , this will deconstruct the object form the edit.ejs

        const response = await geocodingClient.forwardGeocode({
            query: req.body.listing.location,
            limit: 1
        }).send();

        if (response.body.features.length) {
        listing.geometry = response.body.features[0].geometry;
        }


         if (req.file) {
            listing.image = { url: req.file.path, filename: req.file.filename };
           
        }

        await listing.save();
        req.flash("success","Successfully edited the listing");
        res.redirect(`/listings/${id}`);
        }

    
        module.exports.deleteListing=async(req,res)=>{
        let {id}=req.params;
        await Listing.findByIdAndDelete(id);
        req.flash("success","Successfully deleted a listing");
        res.redirect("/listings");
    }