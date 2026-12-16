
import { useState } from 'react';
import { useToast } from '../context/ToastContext';
import { Send } from 'lucide-react';
import api from '../services/api';

export default function ProfileFeedback() {
  const { showToast } = useToast();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    subject: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.subject.trim() || !formData.message.trim()) {
      showToast({
        message: 'Please enter both subject and message.',
        type: 'error'
      });
      return;
    }

    setLoading(true);

    try {
      await api.post('customers/feedback/', {
        subject: formData.subject.trim(),
        message: formData.message.trim()
      });

      showToast({
        message: 'Feedback submitted successfully! Thank you.',
        type: 'success'
      });

      setFormData({
        subject: '',
        message: ''
      });

    } catch (err: any) {
      console.error('Feedback submission error:', err.response?.data || err);

      const data = err.response?.data;

      showToast({
        message:
          data?.subject?.[0] ||
          data?.message?.[0] ||
          data?.detail ||
          'Failed to submit feedback. Please try again.',
        type: 'error'
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-serif text-ink-black mb-6">
        Feedback
      </h2>

      <div className="bg-ivory rounded-xl p-6 mb-8 border border-champagne/30">
        <h3 className="text-lg font-bold text-ink-black mb-4">
          We value your thoughts
        </h3>

        <p className="text-sm text-ink-black/70 mb-6">
          Let us know how we can improve your shopping experience.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">

          <div>
            <label className="block text-xs font-bold tracking-widest uppercase text-ink-black/50 mb-1">
              Subject
            </label>

            <input
              type="text"
              value={formData.subject}
              onChange={e =>
                setFormData({
                  ...formData,
                  subject: e.target.value
                })
              }
              className="w-full bg-white border border-champagne/40 rounded px-4 py-2 focus:outline-none focus:border-ink-black"
              required
              maxLength={100}
            />
          </div>

          <div>
            <label className="block text-xs font-bold tracking-widest uppercase text-ink-black/50 mb-1">
              Message
            </label>

            <textarea
              value={formData.message}
              onChange={e =>
                setFormData({
                  ...formData,
                  message: e.target.value
                })
              }
              className="w-full bg-white border border-champagne/40 rounded px-4 py-2 focus:outline-none focus:border-ink-black h-32 resize-none"
              required
              maxLength={1000}
            />

            <div className="text-right text-xs text-ink-black/40 mt-1">
              {formData.message.length}/1000
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-4 bg-ink-black text-ivory px-6 py-2 rounded text-sm font-bold tracking-wider uppercase hover:bg-ink-black/80 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? (
              'Submitting...'
            ) : (
              <>
                <Send size={16} />
                Submit Feedback
              </>
            )}
          </button>

        </form>
      </div>
    </div>
  );
}
