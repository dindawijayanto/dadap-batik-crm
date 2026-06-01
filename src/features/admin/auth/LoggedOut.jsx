import { useNavigate } from 'react-router-dom';

const LoggedOut = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F9F7F2] flex flex-col items-center justify-center p-4 relative">
      
      {/* Main Card */}
      <div className="bg-white p-10 rounded-2xl shadow-2xl w-full max-w-[420px] text-center">

        {/* Text Content */}
        <h2 className="text-3xl font-bold text-[#3E2723] mb-4 tracking-tight leading-tight">
          You have been logged<br />out safely.
        </h2>
        <p className="text-sm text-gray-500 mb-8 leading-relaxed">
          Thank you for your contribution to<br />Indonesian heritage today.
        </p>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => navigate('/admin/login')}
            className="w-full bg-[#2D1B19] text-white p-4 rounded-xl font-semibold hover:bg-[#3E2723] transition-colors shadow-sm"
          >
            Return to Login
          </button>
          
          <button
            onClick={() => navigate('/')} // Arahkan ke halaman public store nantinya
            className="w-full flex items-center justify-center gap-2 text-[#A85B4B] p-4 rounded-xl font-semibold hover:bg-[#FAF9F5] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            Dadap Batik Public Store
          </button>
        </div>
      </div>

      {/* Footer Copyright */}
      <div className="absolute bottom-8 text-[11px] text-gray-600 font-medium tracking-wide">
        © 2024 Heritage Batik Admin Portal. All Rights Reserved.
      </div>

    </div>
  );
};

export default LoggedOut;