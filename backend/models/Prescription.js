const mongoose = require('mongoose');

const PrescriptionSchema = new mongoose.Schema({
  visitId: { type: mongoose.Schema.Types.ObjectId, ref: 'Visit', required: true },
  medicineName: { type: String, required: true },
  dosage: { type: String, required: true },
  duration: { type: String, required: true },
  startDate: { type: String, required: true },
  dosesTaken: { type: [String], default: [] }
});

module.exports = mongoose.model('Prescription', PrescriptionSchema);