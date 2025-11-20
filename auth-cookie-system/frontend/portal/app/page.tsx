'use client';

import { useState, useEffect } from 'react';
import { loginPhone, loginAdmin, checkSession, logout } from '@/lib/api';

export default function Home() {
  const [user, setUser] = useState<{ user: string; role: string } | null>(null);
  const [loading, setLoading] = useState(true);

  // 1. Check Session on Load
  useEffect(() => {
    checkSession().then((data) => {
      if (data.isAuthenticated) {
        setUser({ user: data.user, role: data.role });
      }
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="p-10 text-center">Loading Gateway connection...</div>;

  // 2. Authenticated View
  if (user) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
        <div className="bg-white p-8 rounded-xl shadow-lg text-center max-w-md w-full font-sans">
          <h1 className="text-2xl font-bold text-green-600 mb-2">Access Granted</h1>
          <p className="text-gray-600 mb-6">
            Logged in as <span className="font-mono font-bold">{user.user}</span>
            <br />
            Role: <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm font-bold">{user.role}</span>
          </p>

          <div className="space-y-3">
            {/* LINK TO ANGULAR APPS - WITH TRAILING SLASHES */}
            {user.role === 'User' && (
              <a href="/user-app/" className="block w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition">
                Resume Application (Angular)
              </a>
            )}
            
            {user.role === 'Admin' && (
              <a href="/admin-app/" className="block w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition">
                Go to Admin Dashboard (Angular)
              </a>
            )}

            <button onClick={logout} className="block w-full border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50">
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3. Login Forms (Unauthenticated)
  return (
    <div className="min-h-screen flex flex-col md:flex-row font-sans">
      {/* LEFT: User Login */}
      <div className="flex-1 bg-blue-50 flex items-center justify-center p-8 border-r border-gray-200">
        <LoginForm type="user" />
      </div>

      {/* RIGHT: Admin Login */}
      <div className="flex-1 bg-white flex items-center justify-center p-8">
        <LoginForm type="admin" />
      </div>
    </div>
  );
}

function LoginForm({ type }: { type: 'user' | 'admin' }) {
  const [val1, setVal1] = useState(''); // Phone or Email
  const [val2, setVal2] = useState(''); // OTP or Password
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      if (type === 'user') await loginPhone(val1, val2);
      else await loginAdmin(val1, val2);
      
      window.location.reload(); 
    } catch (err) {
      setError('Invalid Credentials');
    }
  };

  return (
    <div className="w-full max-w-sm">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">
        {type === 'user' ? 'User Login' : 'Admin Portal'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {type === 'user' ? 'Phone Number' : 'Email Address'}
          </label>
          <input 
            type="text" 
            value={val1}
            onChange={(e) => setVal1(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg text-black"
            placeholder={type === 'user' ? "1234567890" : "admin@test.com"}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {type === 'user' ? 'OTP Code' : 'Password'}
          </label>
          <input 
            type={type === 'user' ? "text" : "password"}
            value={val2}
            onChange={(e) => setVal2(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg text-black"
            placeholder={type === 'user' ? "1234" : "admin123"}
          />
        </div>

        {error && <p className="text-red-500 text-sm">{error}</p>}

        <button className={`w-full text-white font-bold py-3 rounded-lg transition ${
          type === 'user' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-800 hover:bg-gray-900'
        }`}>
          {type === 'user' ? 'Verify & Continue' : 'Access Dashboard'}
        </button>
      </form>
      
      <div className="mt-4 text-xs text-gray-400">
        Test Creds: {type === 'user' ? '1234567890 / 1234' : 'admin@test.com / admin123'}
      </div>
    </div>
  );
}