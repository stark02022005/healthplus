const mongoose = require('mongoose');

const VisitSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  visitDate: { type: String, required: true },
  followUpDate: { type: String, default: null },
  notes: { type: String, default: '' }
});

module.exports = mongoose.model('Visit', VisitSchema);