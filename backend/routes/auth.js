const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Patient = require('../models/Patient');
const Doctor = require('../models/Doctor');

// Patient Register
router.post('/patient/register', async (req, res) => {
  try {
    const { name, patientId, email, phone, dob, address, password } = req.body;

    const existing = await Patient.findOne({ patientId });
    if (existing) {
      return res.status(400).json({ message: 'Patient ID already taken' });
    }

    const hashed = await bcrypt.hash(password, 10);

    const patient = new Patient({
      patientId, name, email, phone, dob, address,
      password: hashed
    });
    await patient.save();

    const token = jwt.sign(
      { id: patient._id, role: 'patient' },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token, user: patient });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Patient Login
router.post('/patient/login', async (req, res) => {
  try {
    const { patientId, email, password } = req.body;

    const patient = await Patient.findOne({ patientId, email });
    if (!patient) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const match = await bcrypt.compare(password, patient.password);
    if (!match) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: patient._id, role: 'patient' },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token, user: patient });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// Doctor Login
router.post('/doctor/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log('Doctor login attempt:', email);

    const doctor = await Doctor.findOne({ email });
    if (!doctor) {
      console.log('Doctor not found!');
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    console.log('Doctor found:', doctor.name);

    const match = await bcrypt.compare(password, doctor.password);
    if (!match) {
      console.log('Password does not match!');
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: doctor._id, role: 'doctor' },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token, user: doctor });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

module.exports = router;