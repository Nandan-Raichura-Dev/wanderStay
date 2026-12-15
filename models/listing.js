const mongoose=require('mongoose');
const Schema=mongoose.Schema;
const Review=require("./review");
const { string } = require('joi');
const categories = require("../utils/categories");

const listingSchema=new Schema({// schema
    title:{
        
       type: String,

       required:true,
    
    }
    
    ,
    description:String,
    image: {
       url:String,
       filename:String,
    },// usl
    price:Number,
    location:String,
    country:String,
    category: { type: String, enum: categories.map(c => c.name) },
    reviews:[
        {
        type:Schema.Types.ObjectId,
        ref:"Review",

        }
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User",
    },

    geometry: {
    type: { type: String, enum: ["Point"] },
    coordinates: { type: [Number] },
},
   
});

listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
    await Review.deleteMany({_id:{$in:listing.reviews}});//delete all reviews whose _id is in the listing.reviews array

    }
});

const Listing=mongoose.model("Listing",listingSchema);

module.exports=Listing;