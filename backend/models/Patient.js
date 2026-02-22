const mongoose = require('mongoose');

const PatientSchema = new mongoose.Schema({
  patientId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  dob: { type: String, required: true },
  address: { type: String, required: true },
  password: { type: String, required: true },
  profilePic: { type: String, default: 'https://i.ibb.co/L5rK598/patient-male.png' }
});

module.exports = mongoose.model('Patient', PatientSchema);