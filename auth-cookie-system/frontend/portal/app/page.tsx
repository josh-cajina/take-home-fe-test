'use client';
import { useState, useEffect } from 'react';
import { loginPhone, loginAdmin, checkSession, logout } from '@/lib/api';

export default function Home() {
  const [user, setUser] = useState<any>(null);
  
  useEffect(() => {
    checkSession().then(data => { if(data.isAuthenticated) setUser(data); });
  }, []);

  if (user) return (
    <div className="p-10 text-center font-sans">
      <h1 className="text-2xl font-bold text-green-600">Gateway Connected</h1>
      <p className="mt-4">User: <b>{user.user}</b> | Role: <b>{user.role}</b></p>
      <div className="mt-6 space-y-2">
        {user.role === 'User' && <a href="/user-app" className="block p-3 bg-blue-600 text-white rounded">Resume Application</a>}
        {user.role === 'Admin' && <a href="/admin-app" className="block p-3 bg-purple-600 text-white rounded">Admin Dashboard</a>}
        <button onClick={logout} className="block w-full p-3 border rounded">Logout</button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen font-sans">
      <LoginSection title="User Login" onSubmit={(a,b) => loginPhone(a,b)} ph1="Phone" ph2="OTP" val1="1234567890" val2="1234" bg="bg-blue-50" />
      <LoginSection title="Admin Login" onSubmit={(a,b) => loginAdmin(a,b)} ph1="Email" ph2="Pass" val1="admin@test.com" val2="admin123" bg="bg-white" />
    </div>
  );
}

function LoginSection({title, onSubmit, ph1, ph2, val1, val2, bg}: any) {
  const [v1, setV1] = useState('');
  const [v2, setV2] = useState('');
  return (
    <div className={`flex-1 flex items-center justify-center ${bg}`}>
      <form onSubmit={async (e) => { e.preventDefault(); await onSubmit(v1, v2); window.location.reload(); }} className="w-64">
        <h2 className="text-xl font-bold mb-4">{title}</h2>
        <input placeholder={`${ph1} (${val1})`} onChange={e=>setV1(e.target.value)} className="w-full mb-2 p-2 border" />
        <input placeholder={`${ph2} (${val2})`} type="password" onChange={e=>setV2(e.target.value)} className="w-full mb-4 p-2 border" />
        <button className="w-full bg-gray-800 text-white p-2 rounded">Login</button>
      </form>
    </div>
  )
}