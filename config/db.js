import mongoose from "mongoose";
export function connectDB(URL){
     try{
          mongoose.connect(URL)
          .then(() => console.log("Database Connected"))
     }
     catch(err){
          console.log(err)
     }
}