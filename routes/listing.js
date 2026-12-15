const express= require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync");
const Listing=require("../models/listing");
const { isLoggedIn, isOwner ,validateListing} = require("../middleware");
const listingController=require("../controllers/listings");
const multer  = require('multer');
const {storage}=require("../cloudConfig");
const upload = multer({ storage, limits: { fileSize: 2 * 1024 * 1024 } }); // 2 MB max






// index route
 router.get("/",wrapAsync(listingController.index));


 
 // new route
router.get("/new",isLoggedIn,listingController.renderNewForm);


 // show route
 router.get("/:id",wrapAsync(listingController.showListing));


 // create route
router.post("/", isLoggedIn, upload.single("listing[image]"), validateListing, wrapAsync(listingController.createListing));

 
 // edit route
 
 router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm));
 
 //update route
 
   router.put("/:id", isLoggedIn, isOwner, upload.single("listing[image]"), validateListing, wrapAsync(listingController.updateListing));
   
    // delete route
 
    router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingController.deleteListing));

    module.exports=router;
 
