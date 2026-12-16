
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { login } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await api.post('auth/login/', {
        email: formData.email.trim().toLowerCase(),
        password: formData.password
      });

      const accessToken = response.data.access;
      const refreshToken = response.data.refresh;
      const user = response.data.user;

      if (!accessToken || !refreshToken || !user) {
        throw new Error('Invalid login response from server.');
      }

      login(accessToken, user, refreshToken);

      navigate('/');
    } catch (err: any) {
      console.error('Login error:', err.response?.data || err);

      const data = err.response?.data;

      setError(
        data?.detail ||
        data?.non_field_errors?.[0] ||
        err.message ||
        'Invalid email or password.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-ivory flex items-center justify-center py-20 px-4 relative overflow-hidden">

      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-l from-[#cfa45d] to-transparent blur-3xl" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-r from-[#cfa45d] to-transparent blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="max-w-md w-full bg-ink-black/40 backdrop-blur-md p-8 md:p-12 shadow-2xl border border-ivory/10 z-10"
      >
        <div className="text-center mb-10">
          <h1 className="font-serif text-3xl md:text-4xl text-ivory mb-3">
            Welcome Back
          </h1>

          <p className="text-ivory/50 text-sm font-light">
            Sign in to access your account and wishlist.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[10px] font-bold tracking-widest text-[#cfa45d] uppercase mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              autoComplete="email"
              className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d] transition-colors placeholder:text-ivory/20"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold tracking-widest text-[#cfa45d] uppercase mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              autoComplete="current-password"
              className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d] transition-colors placeholder:text-ivory/20"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#cfa45d] text-ink-black py-4 text-xs font-bold tracking-widest uppercase hover:bg-ivory transition-colors mt-8 disabled:opacity-50"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-sm text-ivory/50 mt-8 font-light">
          Don't have an account?{' '}
          <Link
            to="/register"
            className="text-[#cfa45d] font-medium hover:text-ivory transition-colors"
          >
            Register here
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
