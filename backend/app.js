import express from "express";
import dotenv from "dotenv"
import cookieParser from "cookie-parser";
import cors from "cors";
dotenv.config()

import authRoutes from "./src/routes/authRoutes.js";
import paymentRoutes from "./src/routes/paymentRoutes.js";
import adminRoutes from "./src/routes/adminRoutes.js";

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin:  process.env.FRONTEND_URL || "http://localhost:5172",
  credentials: true
}));

app.use("/api/auth", authRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/admin", adminRoutes);
app.use("/backend",(req,res)=>{
  res.send("backend is running")
})

export default app;
