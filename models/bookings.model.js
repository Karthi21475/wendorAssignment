import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    serviceId: { type: mongoose.Schema.Types.ObjectId, ref: "Services" },
    slot:{
        time: {type:String},
        date: {type:String},
    },
    address: {
        street: {type:String},
        city: {type:String},
        state: {type:String},
        pincode: {type:String}
    },
    expiresAt: { type: Date, required: true }
}, { timestamps: true });

bookingSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model("Booking", bookingSchema);
