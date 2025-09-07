import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  serviceType: { type: String, required: true },
  category:String,
  price: Number,
  rating: Number
}, { timestamps: true });

export default mongoose.model("Services", serviceSchema);
