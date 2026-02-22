import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { getPatientVisits, getVisitPrescriptions, toggleDose } from '../api';

function PatientCarePlan() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [visits, setVisits] = useState([]);
  const [prescriptions, setPrescriptions] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) navigate('/');
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const { data } = await getPatientVisits(user._id);
      setVisits(data);
      for (const visit of data) {
        const { data: prescs } = await getVisitPrescriptions(visit._id);
        setPrescriptions(prev => ({ ...prev, [visit._id]: prescs }));
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const handleToggleDose = async (prescriptionId) => {
    const today = new Date().toISOString().split('T')[0];
    try {
      await toggleDose(prescriptionId, today);
      fetchData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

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

        <button onClick={() => navigate('/patient-dashboard')}
          className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium mb-6">
          ← Back to Dashboard
        </button>

        <h1 className="text-4xl font-bold text-gray-800 mb-8">My Care Plan</h1>

        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : visits.length === 0 ? (
          <p className="text-center text-gray-500 py-8 bg-white rounded-xl shadow-lg">
            No visit history found. Please see a doctor first.
          </p>
        ) : (
          <div className="space-y-8">
            {visits.map(visit => {
              const today = new Date().toISOString().split('T')[0];
              const visitPrescriptions = prescriptions[visit._id] || [];

              return (
                <div key={visit._id} className="bg-white p-6 rounded-2xl shadow-lg">

                  <div className="border-b-2 border-gray-100 pb-4 mb-4">
                    <h2 className="text-xl font-bold text-gray-800">
                      Visit on {visit.visitDate}
                    </h2>
                    {visit.followUpDate && (
                      <p className="text-sm font-semibold text-red-600 mt-1">
                        Next Follow-up: {visit.followUpDate}
                      </p>
                    )}
                  </div>

                  {/* Doctor Notes */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-700 text-lg mb-2">Doctor's Notes</h3>
                    <p className="text-gray-600 bg-gray-50 p-4 rounded-lg border-2 border-gray-200">
                      {visit.notes}
                    </p>
                  </div>

                  {/* Prescriptions */}
                  <div>
                    <h3 className="font-semibold text-gray-700 text-lg mb-3">Your Prescription</h3>
                    {visitPrescriptions.length === 0 ? (
                      <p className="text-gray-500 text-sm">No prescriptions for this visit.</p>
                    ) : (
                      <ul className="space-y-4">
                        {visitPrescriptions.map(p => {
                          const isTakenToday = p.dosesTaken.includes(today);
                          return (
                            <li key={p._id} className="p-4 rounded-lg bg-gray-50 border-2 border-gray-200">
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                                <div className="mb-2 sm:mb-0">
                                  <span className="font-medium text-lg text-gray-800">
                                    {p.medicineName}
                                  </span>
                                  <span className="text-sm text-gray-500 ml-2">
                                    ({p.dosage} — {p.duration})
                                  </span>
                                </div>
                                <button
                                  onClick={() => handleToggleDose(p._id)}
                                  className={`mt-2 sm:mt-0 px-4 py-2 rounded-lg font-semibold text-sm transition-colors ${
                                    isTakenToday
                                      ? 'bg-teal-500 text-white hover:bg-teal-600'
                                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                  }`}>
                                  {isTakenToday ? '✅ Taken Today' : 'Mark as Taken Today'}
                                </button>
                              </div>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>

                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default PatientCarePlan;