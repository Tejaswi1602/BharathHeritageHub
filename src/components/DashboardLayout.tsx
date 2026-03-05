import { ReactNode, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User as UserIcon, Settings, Key, X, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

export default function DashboardLayout({ children, title, subtitle }: DashboardLayoutProps) {
  const { user, token } = useAuth();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isChangePassOpen, setIsChangePassOpen] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      const res = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess('Password updated successfully!');
        setNewPassword('');
        setConfirmPassword('');
        setTimeout(() => {
          setIsChangePassOpen(false);
          setSuccess('');
        }, 2000);
      } else {
        setError(data.error || 'Failed to update password');
      }
    } catch (err) {
      setError('Something went wrong');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <header>
          <h1 className="text-4xl font-serif font-bold text-[#1a1a1a]">{title}</h1>
          <p className="text-[#1a1a1a]/60">{subtitle}</p>
        </header>

        {user && (
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex flex-col items-center bg-white p-4 rounded-2xl border border-[#1a1a1a]/5 shadow-sm min-w-[120px] cursor-pointer"
            >
              <div className="bg-[#5A5A40]/10 p-3 rounded-full mb-2">
                <UserIcon className="h-8 w-8 text-[#5A5A40]" />
              </div>
              <span className="text-sm font-bold text-[#1a1a1a]">{user.name}</span>
              <span className="text-[10px] uppercase tracking-wider text-[#1a1a1a]/40 font-bold">{user.role}</span>
            </motion.button>

            <AnimatePresence>
              {isProfileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#1a1a1a]/5 z-50 overflow-hidden"
                >
                  <div className="p-4 border-b border-gray-50">
                    <p className="text-xs text-gray-400 font-bold uppercase mb-1">Profile Info</p>
                    <p className="text-sm font-medium text-[#1a1a1a]">Name: <span className="text-[#5A5A40]">{user.name}</span></p>
                    <p className="text-sm font-medium text-[#1a1a1a]">Email: <span className="text-gray-500">{user.email}</span></p>
                  </div>
                  <div className="p-2">
                    <button
                      onClick={() => {
                        setIsProfileOpen(false);
                        setIsChangePassOpen(true);
                      }}
                      className="w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-sm font-medium text-[#1a1a1a]"
                    >
                      <Key className="h-4 w-4 text-[#5A5A40]" />
                      <span>Change Password</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {children}

      {/* Change Password Modal */}
      <AnimatePresence>
        {isChangePassOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl relative"
            >
              <button
                onClick={() => setIsChangePassOpen(false)}
                className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="h-5 w-5 text-gray-400" />
              </button>

              <h3 className="text-2xl font-serif font-bold text-[#1a1a1a] mb-2">Change Password</h3>
              <p className="text-sm text-gray-500 mb-8">Update your account security</p>

              <form onSubmit={handlePasswordChange} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-[#1a1a1a]/70 mb-1">New Password</label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#5A5A40] outline-none"
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1a1a1a]/70 mb-1">Confirm Password</label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#5A5A40] outline-none"
                    placeholder="••••••••"
                  />
                </div>

                {error && <p className="text-red-500 text-xs font-medium">{error}</p>}
                {success && (
                  <div className="flex items-center space-x-2 text-green-600 text-xs font-medium bg-green-50 p-3 rounded-xl">
                    <CheckCircle className="h-4 w-4" />
                    <span>{success}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 bg-[#5A5A40] text-white rounded-xl font-medium hover:bg-[#4a4a35] transition-all"
                >
                  Save New Password
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
