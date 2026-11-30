import { User } from "../models/user.js";

export const createuser = async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        console.log(req.body);

        const data = await User.create({
            name,
            email,
            phone
        });

        console.log("data ===>", data);

        return res.status(201).json({
            status: 201,
            msg: "User created successfully",
            data: data
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            status: 500,
            msg: "Something went wrong",
            error: error.message
        });
    }
};



export const getdeta = async (req,res)=>{

    try {

        const data = await User.find();
        res.send({status:200  , msg:"data fetch" , data:data})
        // console.log("data===>" , data);
    } catch (error) {
        console.log(error.message);
        
        
    }

}


export const deletedata = async(req,res)=>{
    try {
        const {id} = req.params
        console.log(id);

        const data = await User.findByIdAndDelete(id);
        res.send({status:200 , msg :"data delete" , data:data})
        
        
    } catch (error) {
        console.log(error.message);
        
    }

}