

import express from 'express';
import { data, Login, Profile, Register } from '../controllers/auth.js';
import { middleware } from '../middleware/middleware.js';



export const router = express.Router()
router.post("/login" , Login)
router.post("/register" , Register )
router.get("/profile" , middleware ,  Profile);
router.get("/data" , data)

