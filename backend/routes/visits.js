const express = require('express');
const router = express.Router();
const Visit = require('../models/Visit');

// Get all visits for a patient
router.get('/patient/:patientId', async (req, res) => {
  try {
    const visits = await Visit.find({ 
      patientId: req.params.patientId 
    }).populate('doctorId').sort({ visitDate: -1 });
    res.json(visits);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Start a new visit
router.post('/', async (req, res) => {
  try {
    const visit = new Visit(req.body);
    await visit.save();
    res.json(visit);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Update visit notes
router.patch('/:id/notes', async (req, res) => {
  try {
    const visit = await Visit.findByIdAndUpdate(
      req.params.id, 
      { notes: req.body.notes }, 
      { new: true }
    );
    res.json(visit);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;