import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginAdmin } from '../../../services/supabase/auth';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      await loginAdmin(email, password);
      navigate('/admin/dashboard');
    } catch {
      setErrorMsg('Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F7F2] flex flex-col items-center justify-center p-4">
      {/* Logo & Header */}
      <div className="text-center mb-8">
        <div className="bg-[#3E2723] w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-4">
          {/* Mockup Icon representasi Dadap Batik */}
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h1 className="text-2xl font-serif font-bold text-[#3E2723]">Dadap Batik</h1>
        <h2 className="text-4xl font-serif text-[#3E2723] mt-2 italic">Welcome</h2>
      </div>

      {/* Login Card */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 w-full max-w-md">
        <form onSubmit={handleLogin}>
          <div className="mb-6">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@dadapbatik.com"
              className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-lg outline-none focus:border-[#3E2723] transition-colors"
              required
            />
          </div>

          <div className="mb-8">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full p-3 bg-[#FCFBF8] border border-gray-200 rounded-lg outline-none focus:border-[#3E2723] transition-colors"
              required
            />
          </div>

          {errorMsg && (
            <p className="text-red-500 text-sm mb-4 text-center">{errorMsg}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#3E2723] text-white p-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-[#2D1B19] transition-colors disabled:opacity-70"
          >
            {loading ? 'Logging in...' : 'Login to Dashboard'}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-400">
            Authorized access only. Need help? <span className="text-[#C17C5F] cursor-pointer hover:underline">Contact IT Support</span>
          </p>
        </div>
      </div>

      {/* Decorative Ornaments (Mockup) */}
      <div className="mt-12 flex gap-4 text-[#BDB2A7]">
        <span className="text-xl">leaf</span>
        <span className="text-xl">pattern</span>
        <span className="text-xl">leaf</span>
      </div>
    </div>
  );
};

export default Login;