const express=require('express');
const app=express();
const mongoose=require('mongoose');
const path=require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");

const listings=require("./routes/listing");
const reviews=require("./routes/review");

 const MONGO_URL="mongodb://127.0.0.1:27017/wanderstay";

main()
.then(()=>{
    console.log("db connected");
})
.catch((err)=>{
console.log(err);
});

async function main(){
 await mongoose.connect(MONGO_URL); 
 }

 app.set("view engine","ejs");
 app.set("views",path.join(__dirname,"views"));
 app.use(express.urlencoded({extended:true}));// for params
 app.use(methodOverride("_method"));
 app.engine("ejs",ejsMate);
 app.use(express.static(path.join(__dirname,"/public")));
 app.use(express.urlencoded({extended:true}));

 app.get("/",(req,res)=>{
    res.send("i am root");
 });

 
 

 app.use("/listings",listings);
 app.use("/listings/:id/reviews",reviews)

 

   

   
  app.all("/{*splat}", (req, res, next) => {
         next(new ExpressError(404, "Page not found"));
});


   // erroe handling

   app.use((err,req,res,next)=>{
      // error catching middleware
      let {statusCode=500, message="something went wrong"}=err;

      res.status(statusCode).render("error.ejs",{message});
      //res.status(statusCode).send(message);
   });




 
//  app.get("/testListing",async(req,res)=>{
//        let sampleListing=new Listing({
//         title:"my new villa",
//         description:"by the beach",
//         price: 1200,
//         loaction:"goa, mumbai",
//         country:"india",
//        });

//       await sampleListing.save();
//        console.log("saved donee");
//        res.send("sucess");
//  });

 app.listen(8080,()=>{
console.log("server is listening ");

 });