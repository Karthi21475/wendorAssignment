import express from "express";
import Booking from "../models/bookings.model.js";
import authenticate from "../middlewares/Auth.js";
const router = express.Router();

router.route('/').post(authenticate, async (req, res) => {
    try {
        const { serviceId, slot } = req.body;
        const check=await Booking.findOne({userId:res.user.userId})

        if(!check){
            const booking = new Booking({
                userId:res.user.userId,
                serviceId,
                slot,
                address:res.user.adress,
                expiresAt: new Date(Date.now() + 60 * 60 * 1000)
            });
            
            await booking.save();

            res.status(201).json({ message: "Booking confirmed", booking });
        }else{
            res.json({message:"Can't book another slot while a slot is already booked"})
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}).get(authenticate,async(req,res)=>{
    const bookings=await Booking.find({userId:res.user.userId})
    res.json({bookings:bookings});
}).delete(authenticate,async(req,res)=>{
    await Booking.findOneAndDelete({userId:res.user.userId})
    res.json({message:"deleted"});
})

export default router;
