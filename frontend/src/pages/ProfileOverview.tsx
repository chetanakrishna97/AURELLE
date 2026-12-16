
import { useState, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Camera, Upload, Trash2 } from 'lucide-react';
import api from '../services/api';

export default function ProfileOverview() {
  const { user, login } = useAuth();
  const { showToast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(
    user?.avatarUrl || null
  );

  const updateProfile = async (avatarUrl: string) => {
    const response = await api.put('auth/profile/', {
      avatar_url: avatarUrl
    });

    const updatedUser = response.data.user;

    if (!updatedUser) {
      throw new Error('Invalid profile response from server.');
    }

    const token = localStorage.getItem('token');
    const refreshToken = localStorage.getItem('refresh') || undefined;

    if (!token) {
      throw new Error('Please log in again.');
    }

    login(token, updatedUser, refreshToken);
    setPreview(updatedUser.avatarUrl || null);
  };

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast({
        message: 'Please upload an image file.',
        type: 'error'
      });
      e.target.value = '';
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showToast({
        message: 'Image must be less than 2MB.',
        type: 'error'
      });
      e.target.value = '';
      return;
    }

    setLoading(true);

    try {
      const base64String = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
          if (typeof reader.result === 'string') {
            resolve(reader.result);
          } else {
            reject(new Error('Unable to read image.'));
          }
        };

        reader.onerror = () => reject(new Error('Unable to read image.'));
        reader.readAsDataURL(file);
      });

      await updateProfile(base64String);

      showToast({
        message: 'Profile photo updated successfully.',
        type: 'success'
      });
    } catch (err: any) {
      console.error('Avatar upload error:', err.response?.data || err);

      showToast({
        message:
          err.response?.data?.detail ||
          err.message ||
          'Failed to upload photo.',
        type: 'error'
      });
    } finally {
      setLoading(false);
      e.target.value = '';
    }
  };

  const removeAvatar = async () => {
    setLoading(true);

    try {
      await updateProfile('');

      showToast({
        message: 'Profile photo removed.',
        type: 'success'
      });
    } catch (err: any) {
      console.error('Avatar removal error:', err.response?.data || err);

      showToast({
        message:
          err.response?.data?.detail ||
          err.message ||
          'Failed to remove photo.',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-serif text-ink-black mb-6">
        Profile Overview
      </h2>

      <div className="bg-ivory rounded-xl p-6 mb-8 border border-champagne/30 flex flex-col md:flex-row items-center gap-8">
        <div className="relative group shrink-0">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-sm bg-champagne/20 flex items-center justify-center">
            {preview ? (
              <img
                src={preview}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            ) : (
              <UserPlaceholder />
            )}
          </div>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={loading}
            className="absolute bottom-0 right-0 bg-ink-black text-ivory p-2 rounded-full hover:bg-ink-black/80 transition-colors shadow-md disabled:opacity-50"
            title="Upload new photo"
          >
            <Camera size={16} />
          </button>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
        </div>

        <div className="flex-1 text-center md:text-left">
          <h3 className="text-xl font-serif font-bold text-ink-black mb-1">
            {user?.firstName} {user?.lastName}
          </h3>

          <p className="text-ink-black/60 text-sm mb-4">
            {user?.email}
          </p>

          <div className="flex justify-center md:justify-start gap-4">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={loading}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-black hover:text-ink-black/70 transition-colors"
            >
              <Upload size={14} />
              Change Photo
            </button>

            {preview && (
              <button
                type="button"
                onClick={removeAvatar}
                disabled={loading}
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-dusty-rose hover:text-dusty-rose/70 transition-colors"
              >
                <Trash2 size={14} />
                Remove
              </button>
            )}
          </div>

          {loading && (
            <p className="text-xs text-ink-black/50 mt-3">
              Updating profile...
            </p>
          )}
        </div>
      </div>

      <div className="bg-ivory rounded-xl p-6 mb-8 border border-champagne/30">
        <h3 className="text-lg font-bold text-ink-black mb-4">
          Account Details
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div>
            <p className="text-ink-black/50 font-bold tracking-widest uppercase text-xs mb-1">
              Name
            </p>
            <p className="text-ink-black font-medium">
              {user?.firstName} {user?.lastName}
            </p>
          </div>

          <div>
            <p className="text-ink-black/50 font-bold tracking-widest uppercase text-xs mb-1">
              Email
            </p>
            <p className="text-ink-black font-medium">
              {user?.email}
            </p>
          </div>

          <div>
            <p className="text-ink-black/50 font-bold tracking-widest uppercase text-xs mb-1">
              Phone
            </p>
            <p className="text-ink-black font-medium">
              {user?.phone || 'Not provided'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function UserPlaceholder() {
  return (
    <svg
      className="w-16 h-16 text-ink-black/20"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );
}
