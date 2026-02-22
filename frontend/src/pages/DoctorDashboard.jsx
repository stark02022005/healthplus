import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { getQueue, callNext } from '../api';

function DoctorDashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) navigate('/');
    fetchQueue();
  }, []);

  const fetchQueue = async () => {
    try {
      const { data } = await getQueue(user._id);
      setQueue(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleCallNext = async () => {
    try {
      await callNext(user._id, user._id);
      fetchQueue();
    } catch (err) {
      console.error(err);
    }
  };

  const handleEndSession = async () => {
    if (!nowServing) return;
    try {
      await callNext(nowServing._id, user._id);
      fetchQueue();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const nowServing = queue.find(q => q.status === 'serving');
  const waitingQueue = queue.filter(q => q.status === 'waiting');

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
          Welcome, {user?.name}! 👨‍⚕️
        </h1>
        <p className="text-gray-500 text-lg mb-8">{user?.specialization}</p>

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Now Serving */}
            <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-xl text-center">
              <h2 className="text-xl font-bold text-gray-700 mb-4">Now Serving</h2>
              {nowServing ? (
                <div className="p-4 bg-indigo-50 rounded-xl">
                  <p className="text-7xl font-extrabold text-indigo-600">
                    {nowServing.tokenNumber}
                  </p>
                  <p className="text-gray-600 mt-2 font-semibold">
                    {nowServing.patientId?.name}
                  </p>
                  <div className="mt-3 text-left bg-white p-3 rounded-lg border border-indigo-200">
                    <p className="text-sm font-bold text-indigo-700">Complaint:</p>
                    <p className="text-gray-800">{nowServing.complaint || 'Not submitted'}</p>
                    <p className="text-sm font-bold text-indigo-700 mt-2">Symptoms:</p>
                    <p className="text-sm text-gray-600">{nowServing.symptoms || 'Not submitted'}</p>
                  </div>
                  <button
                    onClick={() => navigate(`/patient-editor/${nowServing.patientId?._id}`)}
                    className="mt-4 w-full py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-all">
                    View Records
                  </button>
                </div>
              ) : (
                <p className="text-2xl font-bold text-gray-400 my-8">No patient being served.</p>
              )}

              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  onClick={handleCallNext}
                  disabled={waitingQueue.length === 0}
                  className="py-2 px-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed text-sm">
                  Call Next
                </button>
                <button
                  onClick={handleEndSession}
                  disabled={!nowServing}
                  className="py-2 px-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed text-sm">
                  End Session
                </button>
              </div>
            </div>

            {/* Waiting Queue */}
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-xl">
              <h2 className="text-xl font-bold text-gray-700 mb-4">
                Waiting Patients ({waitingQueue.length})
              </h2>
              {waitingQueue.length > 0 ? (
                <ul className="space-y-3">
                  {waitingQueue.map((q, index) => (
                    <li key={q._id}
                      onClick={() => navigate(`/patient-editor/${q.patientId?._id}`)}
                      className={`flex items-center justify-between p-4 rounded-xl cursor-pointer hover:shadow-lg transition-all ${index === 0 ? 'bg-indigo-50 border-2 border-indigo-200' : 'bg-gray-50'}`}>
                      <div className="flex items-center">
                        <span className={`w-10 h-10 flex items-center justify-center font-bold text-lg rounded-full ${index === 0 ? 'bg-indigo-500 text-white' : 'bg-gray-200 text-gray-800'}`}>
                          {q.tokenNumber}
                        </span>
                        <div className="ml-4">
                          <p className="font-semibold text-gray-800">{q.patientId?.name}</p>
                          {q.complaint && (
                            <span className="text-xs px-2 py-1 bg-blue-100 text-blue-800 rounded-full">
                              {q.complaint}
                            </span>
                          )}
                        </div>
                      </div>
                      {index === 0 && (
                        <span className="text-sm font-bold text-indigo-700">NEXT</span>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-center text-gray-500 mt-12 text-lg">
                  No patients currently waiting.
                </p>
              )}
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default DoctorDashboard;