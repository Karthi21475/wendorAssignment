import express from "express";
import Service from "../models/services.model.js";

const router = express.Router();

router.get("/", async (req, res) => {
    const services = await Service.find();
    res.json(services);
});
router.get("/:id", async (req, res) => {
    const services = await Service.find({category:req.params.id});
    console.log(services)
    res.json(services);
});
router.get("/book/:id", async (req, res) => {
    const services = await Service.findById(req.params.id);
    res.json(services);
});

export default router;
