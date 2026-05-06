import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { KeyRound } from 'lucide-react';
import API from '../services/api';
import toast from 'react-hot-toast';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return toast.error('Please enter your email');

    setLoading(true);
    try {
      const response = await API.post('/password/forgot', { email });
      toast.success('Link sent! Redirecting to reset page for demo...');
      setTimeout(() => navigate(`/reset-password/${response.data.resetToken}`), 2000);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error sending email');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-color)] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-gradient-to-br from-cyan-500/30 to-emerald-500/10 blur-[100px]" />
      </div>

      <div className="w-full max-w-md p-8 m-4 rounded-3xl glass shadow-2xl relative z-10 border border-gray-200 dark:border-slate-700/50 bg-white dark:bg-[#0f172a]/60">
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-[var(--color-primary)] to-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-xl mb-4 transform transition hover:scale-105">
            <KeyRound size={32} />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white tracking-tight">Forgot Password?</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">Enter your email to receive a reset link</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 ml-1">Email Address</label>
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-white dark:bg-[#0B1524] text-gray-900 dark:text-white"
            />
          </div>

          <Button type="submit" className="w-full py-3 text-lg mt-4" disabled={loading}>
            {loading ? 'Sending...' : 'Send Reset Link'}
          </Button>

          <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
            Remember your password? <Link to="/login" className="text-[var(--color-primary)] font-semibold hover:underline">Log In</Link>
          </p>
        </form>
      </div>
    </div>
  );
};
