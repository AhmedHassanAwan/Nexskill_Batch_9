


import express from "express"
import { createuser   , deletedata, getdeta} from "../controllers/user.js";

export const router = express.Router();



router.post("/user" , createuser);
router.get("/users" , getdeta)
router.delete("/user/:id" , deletedata)


