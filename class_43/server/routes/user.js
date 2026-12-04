

import express from 'express';
import { createuser, getuser , deleteuser , editeuser   } from '../controllers/user.js';


export const router = express.Router()

router.post("/user" , createuser);
router.get("/users" , getuser);
router.delete("/user/:id" , deleteuser);
router.put("/user/:id" , editeuser);

