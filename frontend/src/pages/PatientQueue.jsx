import { useState, useEffect } from 'react';
import { useAuth } from '../AuthContext';
import { getQueue, joinQueue } from '../api';

function PatientQueue() {
  const { user } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [myQueue, setMyQueue] = useState(null);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  const doctorList = [
    { _id: null, name: 'Dr. Smith', specialization: 'General Physician' }
  ];

  useEffect(() => {
    fetchQueueData();
  }, []);

  const fetchQueueData = async () => {
    setLoading(false);
  };

  const handleJoinQueue = async () => {
    if (!selectedDoctor) return;
    try {
      const entry = await joinQueue({
        patientId: user._id,
        doctorId: selectedDoctor
      });
      setMyQueue(entry.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg">
      <h2 className="text-xl font-bold text-gray-700 mb-4">Join a Queue</h2>
      <p className="text-gray-500 mb-4">Select a doctor to get your token.</p>
      <p className="text-gray-400 text-sm">Queue system coming soon!</p>
    </div>
  );
}

export default PatientQueue;