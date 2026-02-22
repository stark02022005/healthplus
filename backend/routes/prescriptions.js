const express = require('express');
const router = express.Router();
const Prescription = require('../models/Prescription');

// Get all prescriptions for a visit
router.get('/visit/:visitId', async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ 
      visitId: req.params.visitId 
    });
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Add a new prescription
router.post('/', async (req, res) => {
  try {
    const prescription = new Prescription(req.body);
    await prescription.save();
    res.json(prescription);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Toggle dose taken
router.patch('/:id/toggle-dose', async (req, res) => {
  try {
    const { date } = req.body;
    const p = await Prescription.findById(req.params.id);
    const idx = p.dosesTaken.indexOf(date);
    if (idx !== -1) {
      p.dosesTaken.splice(idx, 1);
    } else {
      p.dosesTaken.push(date);
    }
    await p.save();
    res.json(p);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;