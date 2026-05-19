import mongoose from "mongoose";


const dbconnect=()=>{
    mongoose.connect(process.env.MONGODB_URL,{dbName:"ShortUrl"})
    .then(()=>console.log("mongodb Connected"))
    .catch((err)=>console.log(err))
}

export {dbconnect}