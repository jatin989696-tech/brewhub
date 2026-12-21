const express = require('express');
const router = express.Router();
const Review = require('../models/Review');

// ADD REVIEW
router.post('/', async (req, res) => {
  try {
    const { productId, userName, rating, comment } = req.body;

    const newReview = new Review({ productId, userName, rating, comment });
    await newReview.save();

    res.status(201).json(newReview);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET REVIEWS FOR A PRODUCT
router.get('/:productId', async (req, res) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId }).sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;