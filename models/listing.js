const mongoose=require('mongoose');
const Schema=mongoose.Schema;
const Review=require("./review");

const listingSchema=new Schema({// schema
    title:{
        
       type: String,

       required:true,
    
    }
    
    ,
    description:String,
    image: {
        filename: String,
        url: {
            type: String,
            set: (v) => (v === "" ? "defaultLink" : v),
        },
    },// usl
    price:Number,
    location:String,
    country:String,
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
   
});

listingSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
    await Review.deleteMany({_id:{$in:listing.reviews}});//delete all reviews whose _id is in the listing.reviews array

    }
});

const Listing=mongoose.model("Listing",listingSchema);

module.exports=Listing;