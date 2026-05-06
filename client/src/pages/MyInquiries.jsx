import { useState, useEffect } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { MessageSquare, Clock, Send } from 'lucide-react';
import API from '../services/api';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export const MyInquiries = () => {
  const { user } = useAuth();
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const fetchInquiries = async () => {
    try {
      const response = await API.get('/inquiries/my');
      setInquiries(response.data);
    } catch (error) {
      toast.error('Failed to load inquiries');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    try {
      await API.post('/inquiries', {
        name: user.name,
        email: user.email,
        message
      });
      toast.success('Inquiry sent successfully!');
      setMessage('');
      fetchInquiries();
    } catch (error) {
      toast.error('Failed to send inquiry');
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading...</div>;

  return (
    <div className="space-y-6 pb-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Inquiries</h1>
        <p className="text-gray-500 dark:text-slate-400">Track and send messages to administration</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* New Inquiry Form */}
        <Card glass className="lg:col-span-1 p-6 h-fit">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
            <MessageSquare size={20} className="text-[var(--color-primary)]" />
            Send New Inquiry
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-slate-300 mb-1">Message Details</label>
              <textarea 
                required
                value={message} 
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your requirements or questions here..." 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-[#0B1524] text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300"
                rows="5"
              ></textarea>
            </div>
            <Button type="submit" className="w-full flex justify-center items-center gap-2">
              <Send size={16} /> Submit
            </Button>
          </form>
        </Card>

        {/* History */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">Past Inquiries</h2>
          
          {inquiries.length === 0 ? (
            <Card glass className="p-8 text-center text-gray-500 dark:text-gray-400 border-dashed">
              No inquiries found. Send one to get started!
            </Card>
          ) : (
            inquiries.map((inq) => (
              <Card glass key={inq._id} className="p-5 flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1">
                    <Clock size={14} /> {new Date(inq.createdAt).toLocaleString()}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${inq.status === 'Unread' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'}`}>
                    {inq.status || 'Pending'}
                  </span>
                </div>
                <p className="text-gray-800 dark:text-gray-200">{inq.message}</p>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
