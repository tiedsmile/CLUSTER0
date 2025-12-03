import React, { useState } from 'react';
import { api } from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', name: '', password: '', role: 'student' });
  const [msg, setMsg] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setMsg(null);
    setLoading(true);
    try {
      const res = await api.post('/auth/signup', form);
      setMsg(res.data?.msg || 'Signed up');
      setForm({ username: '', name: '', password: '', role: 'student' });
      navigate('/');
    } catch (err) {
      setMsg(err.response?.data?.detail || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2 className="auth-title">Create your account</h2>
        <p className="auth-sub">Join StudyBuddy — quick and free</p>
        <form onSubmit={submit} className="auth-form">
          <label className="form-field">
            <span>Username</span>
            <input name="username" value={form.username} onChange={handleChange} placeholder="username" required />
          </label>
          <label className="form-field">
            <span>Your name (optional)</span>
            <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. Aisha Khan" />
          </label>
          <label className="form-field">
            <span>Password</span>
            <input name="password" value={form.password} onChange={handleChange} placeholder="password" type="password" required minLength={6} />
          </label>
          <label className="form-field">
            <span>Role</span>
            <select name="role" value={form.role} onChange={handleChange}>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="parent">Parent</option>
            </select>
          </label>
          <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Creating…' : 'Create account'}</button>
        </form>
        {msg && <div className="form-msg">{msg}</div>}
      </div>
    </div>
  );
}