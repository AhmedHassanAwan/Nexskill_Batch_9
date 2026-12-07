

import express from 'express';
import {RegisterUser} from '../controllers/auth.js';


export const router = express.Router()

router.post("/register" , RegisterUser);
// router.get("/users" , getuser);
// router.delete("/user/:id" , deleteuser);
// router.put("/user/:id" , editeuser);

