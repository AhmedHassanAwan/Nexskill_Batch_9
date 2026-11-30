

import express from "express"
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import {router} from "./routing/user.js"

dotenv.config()

const app = express();
app.use(express.json());
app.use("/api" , router)
connectDB();
const port = process.env.PORT;
console.log(port);


app.get("/" , (req,res)=>{
    res.send({status:200  , msg:"data fetch..."})
});


app.listen(port , ()=>{
    console.log("server is running..." , port);
    
})