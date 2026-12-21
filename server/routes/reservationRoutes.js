const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');

// CREATE RESERVATION
router.post('/', async (req, res) => {
  try {
    const { name, phone, date, time, guests, notes } = req.body;

    const newReservation = new Reservation({
      name,
      phone,
      date,
      time,
      guests,
      notes
    });

    await newReservation.save();

    res.status(201).json({ message: 'Table reserved successfully', reservation: newReservation });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;