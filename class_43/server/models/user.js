

import { timeStamp } from "console";
import mongoose  from "mongoose";


const UserSchema = mongoose.Schema({
    name:{
        type:String,
        require : true
    },
    email:{
        type:String,
        require : true
    },
    phone:{
        type:Number,
        require : true
    },
},
{
    timestamps : true
}
)
export const User  = mongoose.model("users" , UserSchema);