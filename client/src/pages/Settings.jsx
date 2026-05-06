import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Settings as SettingsIcon, Bell, Shield, Key, Moon, Globe, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export const Settings = () => {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const handleSave = (e) => {
    e.preventDefault();
    toast.success('Settings saved successfully!');
  };

  return (
    <div className="space-y-6 pb-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Platform Settings</h1>
        <p className="text-gray-500 dark:text-slate-400">Manage your system preferences</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Settings Sidebar */}
        <div className="md:col-span-1 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 font-medium border border-cyan-500/20">
            <SettingsIcon size={18} /> General
          </button>
        </div>

        {/* Settings Content */}
        <Card glass className="md:col-span-3 p-8">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">General Information</h2>
          
          <form onSubmit={handleSave} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-500 dark:text-slate-300 mb-2">Account Name</label>
                <Input defaultValue={user?.name || ''} className="bg-white dark:bg-[#0B1524] border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-500 dark:text-slate-300 mb-2">Contact Email</label>
                <Input defaultValue={user?.email || ''} type="email" className="bg-white dark:bg-[#0B1524] border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white" disabled />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-500 dark:text-slate-300 mb-2">Account Role</label>
                <Input defaultValue={user?.role?.toUpperCase() || ''} className="bg-white dark:bg-[#0B1524] border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white font-bold text-cyan-600 dark:text-cyan-400" disabled />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-500 dark:text-slate-300 mb-2">Currency</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-[#0B1524] text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500">
                  <option>INR (₹)</option>
                  <option>USD ($)</option>
                </select>
              </div>
            </div>

            <hr className="border-gray-200 dark:border-slate-800 my-8" />

            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Theme Settings</h2>
            
            <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/5">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400">
                  <Moon size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 dark:text-white">Dark Theme</h3>
                  <p className="text-sm text-gray-500 dark:text-slate-400">Enforces the dark UI globally</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked={theme === 'dark'} onChange={toggleTheme} className="sr-only peer" />
                <div className="w-11 h-6 bg-slate-300 dark:bg-slate-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
              </label>
            </div>

            <div className="pt-6 flex justify-end">
              <Button type="submit" className="px-8 bg-gradient-to-r from-cyan-500 to-emerald-500 hover:from-cyan-400 hover:to-emerald-400 text-white border-none shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                Save Preferences
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};
