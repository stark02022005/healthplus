const mongoose = require('mongoose');

const DoctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  specialization: { type: String, required: true },
  profilePic: { type: String, default: 'https://i.ibb.co/L5rK598/doctor.png' }
});

module.exports = mongoose.model('Doctor', DoctorSchema);