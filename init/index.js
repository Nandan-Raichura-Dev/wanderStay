const mongoose=require("mongoose");

const initData=require("./data");
const Listing = require("../models/listing.js");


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

 const initDB=async()=>{
    await Listing.deleteMany({});
     initData.data=initData.data.map((obj)=>({...obj,owner: "6b159ce1ad86e7630c7fef41"}));
    await Listing.insertMany(initData.data);
    console.log("db intializes");
 }

 initDB();