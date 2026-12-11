import { User } from "../models/auth.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"



export const Register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.send({ status: 400, msg: "All filed Are required ! " })
        }

        const emailcheck = await User.findOne({ email })

        if (emailcheck) {
            return res.send({ status: 400, msg: "Email already  Exits !" })

        }

        const hashpassword = await bcrypt.hash(password, 10)
        console.log(hashpassword);


        const data = await User.create({
            name,
            email,
            password: hashpassword
        })

        res.send({ status: 200, msg: "User Register SucessFull", data })

    } catch (error) {

        res.send({ status: 500, msg: "Internel Server Error ", error })

    }
}




export const Login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.send({ status: 400, msg: "All filed Are required ! " })
        }

        const user = await User.findOne({ email })

        if (!user) {
            return res.send({ status: 400, msg: "Invalid Email" })
        }

        const pass = await bcrypt.compare(password, user.password)

        if (!pass) {
            return res.send({ status: 400, msg: "Invalid Password" })
        }

    const token = jwt.sign({id : user._id , name : user.name ,  email:user.email } ,  process.env.SECRETE_KEY , {"expiresIn" :"1d"})

        res.send({ status: 200, msg: "User login Sucessfully",  token})
    } catch (error) {
        res.send({ status: 500, msg: "Internel Server Error ", error })

    }

}

export const Profile = (req, res) => {
    if (!req.user) {
        return res.status(401).json({ status: 401, msg: "Unauthorized: User not found" });
    }

    res.status(200).json({
        status: 200,
        msg: "Profile page loaded successfully!",
        user: {
            id : req.user.id,
            name: req.user.name,
            email: req.user.email
        }
    });
};


export const data = (req,res)=>{
    res.send({msg:"Data fetch"})
}