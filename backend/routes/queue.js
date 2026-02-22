const express = require('express');
const router = express.Router();
const Queue = require('../models/Queue');

// Get queue for a specific doctor
router.get('/:doctorId', async (req, res) => {
  try {
    const queue = await Queue.find({ 
      doctorId: req.params.doctorId, 
      status: { $ne: 'done' } 
    }).populate('patientId');
    res.json(queue);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Join a queue
router.post('/join', async (req, res) => {
  try {
    const { patientId, doctorId } = req.body;
    const doctorQueue = await Queue.find({ doctorId });
    const lastToken = doctorQueue.length > 0 
      ? Math.max(...doctorQueue.map(q => q.tokenNumber)) 
      : 0;
    const entry = new Queue({ 
      patientId, doctorId, tokenNumber: lastToken + 1 
    });
    await entry.save();
    res.json(entry);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Call next patient
router.patch('/:id/call-next', async (req, res) => {
  try {
    const { doctorId } = req.body;
    await Queue.findOneAndUpdate(
      { doctorId, status: 'serving' }, 
      { status: 'done' }
    );
    const next = await Queue.findOne({ 
      doctorId, status: 'waiting' 
    }).sort('tokenNumber');
    if (next) { 
      next.status = 'serving'; 
      await next.save(); 
    }
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Submit symptoms
router.patch('/:id/symptoms', async (req, res) => {
  try {
    const entry = await Queue.findByIdAndUpdate(
      req.params.id, 
      { complaint: req.body.complaint, symptoms: req.body.symptoms }, 
      { new: true }
    );
    res.json(entry);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;