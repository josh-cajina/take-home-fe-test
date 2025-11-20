export const loginPhone = async (phone: string, otp: string) => {
  const res = await fetch('/api/auth/login/phone', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ phone, otp })
  });
  if (!res.ok) throw new Error('Failed');
  return res.json();
};

export const loginAdmin = async (email: string, password: string) => {
  const res = await fetch('/api/auth/login/admin', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) throw new Error('Failed');
  return res.json();
};

export const checkSession = async () => {
  const res = await fetch('/api/auth/session');
  return res.json();
};

export const logout = async () => {
  await fetch('/api/auth/logout', { method: 'POST' });
  window.location.reload();
};