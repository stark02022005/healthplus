const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Doctor = require('./models/Doctor');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    const hashed = await bcrypt.hash('doctor123', 10);
    const doctor = new Doctor({
      name: 'Dr. Smith',
      email: 'doctor@gmail.com',
      password: hashed,
      specialization: 'General Physician',
      profilePic: 'https://i.ibb.co/L5rK598/patient-male.png'
    });
    await doctor.save();
    console.log('✅ Doctor added successfully!');
    mongoose.connection.close();
  })
  .catch(err => console.log(err));
