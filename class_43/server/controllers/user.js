import { User } from "../models/user.js"

export const createuser = async (req, res) => {
    try {
        const { name, email, phone } = req.body;
        console.log(req.body);


        if (!name || !email || !phone) {
            return res.send({ status: 400, msg: "All field are required ! " })
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                status: 409,
                msg: "User already exists with this email"
            });
        }

        const data = await User.create({ name, email, phone });

        res.send({ status: 200, msg: "data create sucessfully", data })
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            status: 500,
            msg: "Internal Server Error"
        });

    }
}



export const getuser = async (req, res) => {
    try {

        const data = await User.find()
        console.log(data);
        res.send({ status: 200, msg: "data fetch sucessfully", data: data })


    } catch (error) {
        console.log(error);
        res.send({ status: 500, msg: "internal error ", error })


    }
}



export const deleteuser = async (req, res) => {
    try {
        const { id } = req.params
        console.log(id);

        const data = await User.findByIdAndDelete(id);

        if (!data) {
            return res.send({ status: 400, msg: "data not found ! " })
        }
        res.send({ status: 200, msg: "data delete sucess fully", data: data })


    } catch (error) {
        console.log(error);
        res.send({ status: 500, msg: "internal error ", error })



    }
}




export const editeuser = async (req, res) => {

    try {
        const { id } = req.params;
        // console.log(id);

        const  updateddata = req.body

const data = await User.findByIdAndUpdate(id, updateddata, { 
  new: true,          
  runValidators: true  
});
         if (!data) {
            return res.send({ status: 400, msg: "data not found ! " })
        }

        res.send({status:200 , msg:"data updated " , updateddata})


    } catch (error) {
        console.log(error);
        res.send({ status: 500, msg: "internal error ", error })

    }




}