import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import { getPatientVisits, startNewVisit, updateNotes, addPrescription, getVisitPrescriptions } from '../api';

function PatientEditor() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { patientId } = useParams();
  const [visits, setVisits] = useState([]);
  const [prescriptions, setPrescriptions] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) navigate('/');
    fetchVisits();
  }, []);

  const fetchVisits = async () => {
    try {
      const { data } = await getPatientVisits(patientId);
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

  const handleStartNewVisit = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      await startNewVisit({
        patientId,
        doctorId: user._id,
        visitDate: today,
        notes: 'Initial assessment. Please record findings here.'
      });
      fetchVisits();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateNotes = async (visitId, notes) => {
    try {
      await updateNotes(visitId, notes);
      alert('Notes saved!');
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddPrescription = async (e, visitId) => {
    e.preventDefault();
    const form = e.target;
    try {
      const today = new Date().toISOString().split('T')[0];
      await addPrescription({
        visitId,
        medicineName: form.medicineName.value,
        dosage: form.dosage.value,
        duration: form.duration.value,
        startDate: today
      });
      form.reset();
      fetchVisits();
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

        {/* Back Button */}
        <button onClick={() => navigate('/doctor-dashboard')}
          className="inline-flex items-center text-indigo-600 hover:text-indigo-800 font-medium mb-6">
          ← Back to Dashboard
        </button>

        <div className="bg-white p-6 rounded-2xl shadow-xl">

          {/* Start New Visit Button */}
          <button onClick={handleStartNewVisit}
            className="w-full mb-6 py-3 bg-teal-500 text-white font-bold rounded-lg hover:bg-teal-600 shadow-md transition-all">
            + Start New Visit
          </button>

          {loading ? (
            <p className="text-center text-gray-500">Loading...</p>
          ) : visits.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No visit history found.</p>
          ) : (
            <div className="space-y-8">
              {visits.map(visit => (
                <div key={visit._id} className="bg-gray-50 p-5 rounded-xl border-2 border-gray-200">

                  <h3 className="text-xl font-bold text-gray-700 mb-4">
                    Visit on {visit.visitDate}
                  </h3>

                  {/* Notes */}
                  <div className="my-4">
                    <label className="block text-md font-semibold text-gray-600 mb-1">
                      Visit Notes
                    </label>
                    <textarea
                      id={`notes-${visit._id}`}
                      className="w-full p-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      rows="4"
                      defaultValue={visit.notes}
                    />
                    <button
                      onClick={() => handleUpdateNotes(visit._id, document.getElementById(`notes-${visit._id}`).value)}
                      className="mt-2 px-4 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-all">
                      Save Notes
                    </button>
                  </div>

                  {/* Prescriptions */}
                  <div className="my-4">
                    <h4 className="font-semibold text-gray-600 mb-2">Prescriptions</h4>
                    <ul className="space-y-2 mb-4">
                      {(prescriptions[visit._id] || []).map(p => (
                        <li key={p._id} className="bg-white p-3 rounded-lg border-2 border-gray-200">
                          <p><strong>{p.medicineName}</strong> — {p.dosage} — {p.duration}</p>
                        </li>
                      ))}
                      {(prescriptions[visit._id] || []).length === 0 && (
                        <p className="text-sm text-gray-500">No prescriptions yet.</p>
                      )}
                    </ul>

                    {/* Add Prescription Form */}
                    <h4 className="font-semibold text-gray-600 mb-2">Add Prescription</h4>
                    <form onSubmit={(e) => handleAddPrescription(e, visit._id)}
                      className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      <input type="text" name="medicineName" placeholder="Medicine Name"
                        className="sm:col-span-2 p-3 border-2 border-gray-200 rounded-lg" required />
                      <input type="text" name="dosage" placeholder="Dosage (e.g., 1 tablet daily)"
                        className="p-3 border-2 border-gray-200 rounded-lg" required />
                      <input type="text" name="duration" placeholder="Duration (e.g., 30 days)"
                        className="p-3 border-2 border-gray-200 rounded-lg" required />
                      <button type="submit"
                        className="sm:col-span-4 w-full py-3 bg-teal-500 text-white rounded-lg hover:bg-teal-600 font-semibold transition-all">
                        Add Medicine
                      </button>
                    </form>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default PatientEditor;