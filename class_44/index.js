
import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { router } from './router/auth.js';
import dns from "dns";
import cors from "cors"

dotenv.config()

const app = express()

// const option = {
//   origin:"http://localhost:5173",
// }

// app.use(cors(option));

dns.setServers(["1.1.1.1","8.8.8.8"])




app.use(express.json());

connectDB();

app.use("/api" , router)





app.get('/', (req, res) => {
  res.send('Hello World!')
})


const port = process.env.PORT

app.listen(port , ()=>{
    console.log("server is running" , port);
      console.log(process.env.MONGODB);
    
}) 