

import mongoose from "mongoose";


export const connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGODB)
        console.log("mongoDB connect sucessfull ✔");
    } catch (error) {
        console.log(error);
        
        
    }
}