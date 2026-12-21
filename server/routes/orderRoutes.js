const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// PLACE ORDER
router.post('/', async (req, res) => {
  try {
    const { userId, customerName, phone, address, items, totalAmount } = req.body;

    const newOrder = new Order({
      userId,
      customerName,
      phone,
      address,
      items,
      totalAmount
    });

    await newOrder.save();

    res.status(201).json({ message: 'Order placed successfully', order: newOrder });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET ORDERS FOR A USER
router.get('/user/:userId', async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;