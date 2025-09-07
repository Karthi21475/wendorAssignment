import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import UserRoutes from "./routes/User.route.js";
import ServiceRoutes from "./routes/Services.route.js";
import BookingRoutes from './routes/Booking.route.js'
import cookieParser from "cookie-parser";
dotenv.config();

const app=express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({origin:"https://wendor-assignment-fe.vercel.app",credentials:true}));

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log("MongoDB Connected")
    app.listen(process.env.PORT,()=>{console.log(`server listening at ${process.env.PORT}`)});
})
.catch(err => console.log(err));
app.use('/api/user',UserRoutes);
app.use('/api/services',ServiceRoutes);
app.use('/api/bookings',BookingRoutes);