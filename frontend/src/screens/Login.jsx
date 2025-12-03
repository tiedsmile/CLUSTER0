import React, { useState } from 'react';
import { api } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [msg, setMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null);
    setLoading(true);
    try {
      const res = await api.post('/auth/login', form);
      localStorage.setItem('access_token', res.data.access_token);
      navigate('/');
    } catch (err) {
      setMsg(err.response?.data?.detail || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Welcome back</h2>
        <p className="auth-sub">Sign in to your StudyBuddy account</p>
        <form onSubmit={submit} className="auth-form">
          <label className="form-field">
            <span>Username</span>
            <input name="username" value={form.username} onChange={handleChange} placeholder="username" required />
          </label>
          <label className="form-field">
            <span>Password</span>
            <input name="password" value={form.password} onChange={handleChange} placeholder="password" type="password" required />
          </label>
          <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
        </form>
        {msg && <div className="form-msg">{msg}</div>}
      </div>
    </div>
  );
}