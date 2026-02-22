import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { joinQueue, getQueue, submitSymptoms } from '../api';

const DOCTOR = {
  _id: '69998a3291f018dcf056b81e',
  name: 'Dr. Smith',
  specialization: 'General Physician'
};

function PatientDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [queue, setQueue] = useState([]);
  const [myEntry, setMyEntry] = useState(null);
  const [symptoms, setSymptoms] = useState({ complaint: '', symptoms: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) navigate('/');
    fetchQueue();
  }, []);

  const fetchQueue = async () => {
    try {
      const { data } = await getQueue(DOCTOR._id);
      setQueue(data);
      const mine = data.find(q => q.patientId?._id === user._id || q.patientId === user._id);
      setMyEntry(mine || null);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleJoinQueue = async () => {
    try {
      await joinQueue({ patientId: user._id, doctorId: DOCTOR._id });
      fetchQueue();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmitSymptoms = async (e) => {
    e.preventDefault();
    try {
      await submitSymptoms(myEntry._id, symptoms);
      fetchQueue();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const servingNow = queue.find(q => q.status === 'serving');
  const waitingQueue = queue.filter(q => q.status === 'waiting');
  const myPosition = myEntry ? waitingQueue.findIndex(q => q._id === myEntry._id) + 1 : 0;

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-10">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-gray-800">
            Health<span className="text-indigo-600">Plus</span>
          </div>
          <button onClick={handleLogout}
            className="px-5 py-2 bg-black text-white font-semibold rounded-lg hover:bg-gray-800 transition-all">
            Logout
          </button>
        </nav>
      </header>

      <div className="container mx-auto px-6 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Welcome, {user?.name?.split(' ')[0]}! 👋
        </h1>
        <p className="text-gray-500 text-lg mb-4">Patient ID: {user?.patientId}</p>

        {/* Care Plan Button */}
        <button
          onClick={() => navigate('/patient-care-plan')}
          className="mb-8 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all shadow-md">
          📋 View My Care Plan
        </button>

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : myEntry ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Symptom Form */}
            {(!myEntry.complaint || !myEntry.symptoms) && (
              <div className="md:col-span-2 bg-red-50 p-6 rounded-2xl shadow-lg border-4 border-red-200">
                <h2 className="text-xl font-bold text-red-800 mb-2">⚠️ Pre-Visit Triage Required</h2>
                <p className="text-red-700 mb-4">Please submit your symptoms before seeing the doctor.</p>
                <form onSubmit={handleSubmitSymptoms} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Primary Complaint (e.g., Headache, Fever)"
                    className="w-full px-4 py-2 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    value={symptoms.complaint}
                    onChange={(e) => setSymptoms({ ...symptoms, complaint: e.target.value })}
                    required
                  />
                  <textarea
                    placeholder="Detailed symptoms..."
                    className="w-full px-4 py-2 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    rows="2"
                    value={symptoms.symptoms}
                    onChange={(e) => setSymptoms({ ...symptoms, symptoms: e.target.value })}
                    required
                  />
                  <button type="submit"
                    className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 font-semibold transition-all">
                    Submit Symptoms
                  </button>
                </form>
              </div>
            )}

            {/* My Token */}
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h2 className="text-xl font-bold text-gray-700 mb-4">Your Token</h2>
              <div className="text-center bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-xl border-2 border-indigo-200">
                <p className="text-lg text-indigo-700 font-semibold">Seeing {DOCTOR.name}</p>
                <p className="text-7xl font-extrabold text-indigo-800 my-4">{myEntry.tokenNumber}</p>
                <span className="px-3 py-1 text-xs font-bold rounded-full bg-yellow-100 text-yellow-800 border border-yellow-200 capitalize">
                  {myEntry.status}
                </span>
              </div>
              <div className="mt-6 space-y-3">
                <p className="text-gray-600">⏱ Estimated Wait: <strong>{myPosition * 5} mins</strong></p>
                <p className="text-gray-600">👥 People Ahead: <strong>{myPosition}</strong></p>
              </div>
            </div>

            {/* Queue Status */}
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h2 className="text-xl font-bold text-gray-700 mb-4">Queue Status</h2>
              <div className="bg-green-50 p-4 rounded-xl border-2 border-green-200 mb-4">
                <p className="font-semibold text-green-800">Now Serving</p>
                <p className="text-5xl font-extrabold text-green-900">
                  {servingNow ? servingNow.tokenNumber : '---'}
                </p>
              </div>
              <div className="bg-gray-50 p-4 rounded-xl border-2 border-gray-200">
                <p className="font-semibold text-gray-700 mb-3">Next in Line</p>
                <div className="flex space-x-3 flex-wrap gap-2">
                  {waitingQueue.slice(0, 5).map(q => (
                    <span key={q._id}
                      className="w-12 h-12 flex items-center justify-center bg-gray-200 text-gray-800 font-bold rounded-full text-lg">
                      {q.tokenNumber}
                    </span>
                  ))}
                </div>
              </div>
            </div>

          </div>
        ) : (
          /* Join Queue */
          <div className="bg-white p-6 rounded-2xl shadow-lg max-w-md">
            <h2 className="text-xl font-bold text-gray-700 mb-2">Join a Queue</h2>
            <p className="text-gray-500 mb-6">Select a doctor to get your token.</p>
            <div className="p-4 rounded-xl border-2 border-indigo-200 bg-indigo-50 mb-6">
              <p className="font-semibold text-gray-800">🟢 {DOCTOR.name}</p>
              <p className="text-sm text-gray-500">{DOCTOR.specialization} — {waitingQueue.length} waiting</p>
            </div>
            <button onClick={handleJoinQueue}
              className="w-full py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition-all">
              Join Queue
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default PatientDashboard;