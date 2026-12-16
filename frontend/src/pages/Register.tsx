
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { motion } from 'framer-motion';

export default function Register() {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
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
      const response = await api.post('auth/register/', formData);

      login(
        response.data.access,
        response.data.user,
        response.data.refresh
      );

      navigate('/');
    } catch (err: any) {
      const data = err.response?.data;

      if (data?.email) {
        setError(data.email[0]);
      } else if (data?.password) {
        setError(data.password[0]);
      } else {
        setError(
          data?.detail ||
          'Registration failed. Please check your details.'
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-ivory flex items-center justify-center py-20 px-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-r from-[#cfa45d] to-transparent blur-3xl"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gradient-to-l from-[#cfa45d] to-transparent blur-3xl"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-md w-full bg-ink-black/40 backdrop-blur-md p-8 md:p-12 shadow-2xl border border-ivory/10 z-10"
      >
        <div className="text-center mb-10">
          <h1 className="font-serif text-3xl md:text-4xl text-ivory mb-3">
            Join The Atelier
          </h1>
          <p className="text-ivory/50 text-sm font-light">
            Create an account to unlock premium access.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] font-bold tracking-widest text-[#cfa45d] uppercase mb-2">
                First Name
              </label>
              <input
                type="text"
                name="first_name"
                required
                value={formData.first_name}
                onChange={handleChange}
                className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d]"
                placeholder="First Name"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold tracking-widest text-[#cfa45d] uppercase mb-2">
                Last Name
              </label>
              <input
                type="text"
                name="last_name"
                required
                value={formData.last_name}
                onChange={handleChange}
                className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d]"
                placeholder="Last Name"
              />
            </div>
          </div>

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
              className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d]"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold tracking-widest text-[#cfa45d] uppercase mb-2">
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d]"
              placeholder="Enter phone number"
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
              minLength={8}
              value={formData.password}
              onChange={handleChange}
              className="w-full border border-ivory/20 bg-transparent px-4 py-3 text-sm text-ivory focus:outline-none focus:border-[#cfa45d]"
              placeholder="Create a password (minimum 8 characters)"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#cfa45d] text-ink-black py-4 text-xs font-bold tracking-widest uppercase hover:bg-ivory transition-colors mt-8 disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-sm text-ivory/50 mt-8 font-light">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-[#cfa45d] font-medium hover:text-ivory transition-colors"
          >
            Sign in here
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
