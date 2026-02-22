import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './AuthContext';
import LoginPortal from './pages/LoginPortal';
import PatientLogin from './pages/PatientLogin';
import PatientRegister from './pages/PatientRegister';
import DoctorLogin from './pages/DoctorLogin';
import PatientDashboard from './pages/PatientDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientEditor from './pages/PatientEditor';
import PatientCarePlan from './pages/PatientCarePlan';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPortal />} />
          <Route path="/patient-login" element={<PatientLogin />} />
          <Route path="/patient-register" element={<PatientRegister />} />
          <Route path="/doctor-login" element={<DoctorLogin />} />
          <Route path="/patient-dashboard" element={<PatientDashboard />} />
          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
          <Route path="/patient-editor/:patientId" element={<PatientEditor />} />
          <Route path="/patient-care-plan" element={<PatientCarePlan />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;