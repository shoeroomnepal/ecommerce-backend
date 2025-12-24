import express from "express";
import { Order } from "../models/Order.js";

const router = express.Router();

// POST create new order
router.post("/", async (req, res) => {
  try {
    const order = new Order(req.body);
    const saved = await order.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export { router as orderRoutes };
