
import { Auth } from "../models/auth.js"


export const RegisterUser = async(req,res)=>{
    try {

        const {name , email , password} = req.body;

        if (!name || !email || !password) {
            return res.send({status:400 , msg:"All field are required ! "})
            
        }

        const data = await Auth.create({name , email  , password})

        res.sen({data})
        
    } catch (error) {
        console.log(error);
        res.send({status:500 , msg:"Server Error" , error:error.message})
        
        
    }

}