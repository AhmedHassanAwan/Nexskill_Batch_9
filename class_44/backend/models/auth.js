

import mongoose from "mongoose";


const AuthSchema = mongoose.Schema({
    name:{
        type:String,
        required : true
    },
    email : {
         type:String,
        required : true,
        unique : true
    }, 
    password : {
        type:String,
        required : true
    }
},{

    timestamps : true

})


export const User = mongoose.model("Auth" , AuthSchema)