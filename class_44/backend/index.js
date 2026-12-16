
import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { router } from './router/auth.js';
import cors from 'cors';
import dns from 'dns';

dotenv.config();

const app = express();

dns.setServers(["1.1.1.1", "8.8.8.8"]);

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://nexskill-batch-91.vercel.app"
  ],
  credentials: true
}));

app.use(express.json());

connectDB();

app.use("/api", router);

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
