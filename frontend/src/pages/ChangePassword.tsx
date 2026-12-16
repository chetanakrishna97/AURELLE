
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function ChangePassword() {
  const [formData, setFormData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { user } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.newPassword !== formData.confirmPassword) {
      setError('New passwords do not match.');
      return;
    }

    if (formData.newPassword.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    if (formData.oldPassword === formData.newPassword) {
      setError('New password must be different from your current password.');
      return;
    }

    setLoading(true);

    try {
      await api.post('auth/change-password/', {
        old_password: formData.oldPassword,
        new_password: formData.newPassword
      });

      setSuccess('Password changed successfully.');

      setFormData({
        oldPassword: '',
        newPassword: '',
        confirmPassword: ''
      });

      setTimeout(() => {
        if (user?.role === 'ADMIN') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      }, 1200);

    } catch (err: any) {
      console.error('Change password error:', err.response?.data || err);

      const data = err.response?.data;

      setError(
        data?.old_password?.[0] ||
        data?.new_password?.[0] ||
        data?.detail ||
        data?.message ||
        'Failed to change password. Please check your current password.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-ivory flex items-center justify-center py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-ink-black/40 backdrop-blur-md p-8 md:p-12 shadow-2xl border border-ivory/10 z-10"
      >
        <div className="text-center mb-10">
          <h1 className="font-serif text-2xl md:text-3xl text-ivory mb-3">
            Update Password
          </h1>

          <p className="text-ivory/50 text-sm font-light">
            For security reasons, update your password before continuing.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 p-3 bg-green-500/10 border border-green-500/30 text-green-400 text-sm text-center">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[10px] font-bold tracking-widest text-[#cfa45d] uppercase mb-2">
              Current Password
            </label>

            <input
              type="password"
              name="oldPassword"
              required
              value={formData.oldPassword}
              onChange={handleChange}
              autoComplete="current-password"
              className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d]"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold tracking-widest text-[#cfa45d] uppercase mb-2">
              New Password
            </label>

            <input
              type="password"
              name="newPassword"
              required
              minLength={8}
              value={formData.newPassword}
              onChange={handleChange}
              autoComplete="new-password"
              className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d]"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold tracking-widest text-[#cfa45d] uppercase mb-2">
              Confirm New Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              required
              minLength={8}
              value={formData.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
              className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#cfa45d] text-ink-black py-4 text-xs font-bold tracking-widest uppercase hover:bg-ivory transition-colors mt-8 disabled:opacity-50"
          >
            {loading ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
