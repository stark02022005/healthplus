import { useNavigate } from 'react-router-dom';

function LoginPortal() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl text-center">
        
        <div className="text-2xl font-bold text-gray-800 tracking-wider">
          Health<span className="text-indigo-600">Plus</span>
        </div>
        
        <p className="text-gray-500 mt-4 mb-10">
          Your partner in comprehensive healthcare.
        </p>
        
        <div className="space-y-4">
          <button
            onClick={() => navigate('/patient-login')}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg shadow-lg hover:shadow-xl font-semibold text-lg transition-all"
          >
            Patient Portal
          </button>
          
          <button
            onClick={() => navigate('/doctor-login')}
            className="w-full bg-gradient-to-r from-green-500 to-teal-500 text-white py-3 rounded-lg shadow-lg hover:shadow-xl font-semibold text-lg transition-all"
          >
            Doctor Portal
          </button>
        </div>

      </div>
    </div>
  );
}

export default LoginPortal;