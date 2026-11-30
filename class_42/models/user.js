


import mongoose from "mongoose";

const userschema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type : String,
        required : true
    },
    phone :{
        type : Number,
        required : true
    }
})


export const User = mongoose.model("Users" , userschema);