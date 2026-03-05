import { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth, Role } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { Shield, Heart, PenTool, MapPin } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Role>('enthusiast');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const successMessage = location.state?.message;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role }),
      });
      const data = await res.json();
      if (res.ok) {
        login(data.token, data.user);
        navigate(`/dashboard/${data.user.role}`);
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('Something went wrong');
    }
  };

  const roles: { id: Role; label: string; icon: any }[] = [
    { id: 'admin', label: 'Admin', icon: Shield },
    { id: 'enthusiast', label: 'Enthusiast', icon: Heart },
    { id: 'creator', label: 'Creator', icon: PenTool },
    { id: 'guide', label: 'Tour Guide', icon: MapPin },
  ];

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-[#f5f2ed] px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full space-y-8 bg-white p-8 rounded-3xl shadow-xl border border-[#1a1a1a]/5"
      >
        <div>
          <h2 className="text-center text-3xl font-serif font-bold text-[#1a1a1a]">
            Welcome Back
          </h2>
          {successMessage && (
            <p className="mt-2 text-center text-sm text-green-600 font-medium bg-green-50 p-2 rounded-lg">
              {successMessage}
            </p>
          )}
          <p className="mt-2 text-center text-sm text-[#1a1a1a]/60">
            Select your role and sign in to your account
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {roles.map((r) => (
            <button
              key={r.id}
              onClick={() => setRole(r.id)}
              className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all ${
                role === r.id
                  ? 'border-[#5A5A40] bg-[#5A5A40]/5 text-[#5A5A40]'
                  : 'border-transparent bg-gray-50 text-gray-400 hover:bg-gray-100'
              }`}
            >
              <r.icon className="h-6 w-6 mb-1" />
              <span className="text-xs font-medium">{r.label}</span>
            </button>
          ))}
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#1a1a1a]/70 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#5A5A40] focus:border-transparent outline-none transition-all"
                placeholder="email@bharat.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#1a1a1a]/70 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#5A5A40] focus:border-transparent outline-none transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-[#5A5A40] hover:bg-[#4a4a35] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#5A5A40] transition-all"
          >
            log in
          </button>
        </form>

        <p className="text-center text-sm text-[#1a1a1a]/60 mt-4">
          Don't have an account?{' '}
          <Link to="/signup" className="text-[#5A5A40] font-bold hover:underline">
            signin
          </Link>
        </p>

        <div className="mt-6 p-4 bg-[#f5f2ed] rounded-xl text-xs text-[#1a1a1a]/60">
          <p className="font-bold mb-1">Sample Credentials:</p>
          <ul className="space-y-1">
            <li>Admin: admin@bharat.com / admin123</li>
            <li>Enthusiast: user@bharat.com / user123</li>
            <li>Creator: creator@bharat.com / creator123</li>
            <li>Guide: guide@bharat.com / guide123</li>
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
