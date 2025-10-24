const express = require("express");
const router = express.Router();
const Tour = require("../models/Tour");
const { protect, authorize } = require("../middleware/auth");

// @route   GET /api/tours
// @desc    Get all tours
// @access  Public
router.get("/", async (req, res) => {
  try {
    const tours = await Tour.find().sort({ createdAt: -1 });
    res.json(tours);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/tours/featured
// @desc    Get featured tours
// @access  Public
router.get("/featured", async (req, res) => {
  try {
    const tours = await Tour.find({ featured: true }).limit(6);
    res.json(tours);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/tours/:id
// @desc    Get single tour
// @access  Public
router.get("/:id", async (req, res) => {
  try {
    const tour = await Tour.findById(req.params.id);
    if (!tour) {
      return res.status(404).json({ message: "Tour not found" });
    }
    res.json(tour);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/tours
// @desc    Create new tour
// @access  Private/Admin
router.post("/", protect, authorize("admin"), async (req, res) => {
  try {
    const tour = await Tour.create(req.body);
    res.status(201).json(tour);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/tours/:id
// @desc    Update tour
// @access  Private/Admin
router.put("/:id", protect, authorize("admin"), async (req, res) => {
  try {
    const tour = await Tour.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!tour) {
      return res.status(404).json({ message: "Tour not found" });
    }
    res.json(tour);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/tours/:id
// @desc    Delete tour
// @access  Private/Admin
router.delete("/:id", protect, authorize("admin"), async (req, res) => {
  try {
    const tour = await Tour.findByIdAndDelete(req.params.id);
    if (!tour) {
      return res.status(404).json({ message: "Tour not found" });
    }
    res.json({ message: "Tour removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
