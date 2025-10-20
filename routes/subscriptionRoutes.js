import express from "express";
import Subscription from "../models/Subscription.js";

const router = express.Router();

// GET all subscriptions
router.get("/", async (req, res) => {
  try {
    const subs = await Subscription.find().sort({ renewalDate: 1 });
    res.json(subs);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch subscriptions" });
  }
});

// GET single subscription by ID
router.get("/:id", async (req, res) => {
  try {
    const sub = await Subscription.findById(req.params.id);
    if (!sub) {
      return res.status(404).json({ error: "Subscription not found" });
    }
    res.json(sub);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch subscription" });
  }
});

// POST new subscription
router.post("/", async (req, res) => {
  try {
    const { name, planType, price, renewalDate } = req.body;
    
    // Validation
    if (!name || !price || !renewalDate) {
      return res.status(400).json({ error: "Name, price, and renewal date are required" });
    }
    
    const newSub = new Subscription({ name, planType, price, renewalDate });
    await newSub.save();
    res.status(201).json(newSub);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// PUT update subscription
router.put("/:id", async (req, res) => {
  try {
    const { name, planType, price, renewalDate } = req.body;
    
    const updatedSub = await Subscription.findByIdAndUpdate(
      req.params.id,
      { name, planType, price, renewalDate },
      { new: true, runValidators: true }
    );
    
    if (!updatedSub) {
      return res.status(404).json({ error: "Subscription not found" });
    }
    
    res.json(updatedSub);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE subscription
router.delete("/:id", async (req, res) => {
  try {
    const deletedSub = await Subscription.findByIdAndDelete(req.params.id);
    
    if (!deletedSub) {
      return res.status(404).json({ error: "Subscription not found" });
    }
    
    res.json({ message: "Subscription deleted successfully", deletedSub });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete subscription" });
  }
});

export default router;