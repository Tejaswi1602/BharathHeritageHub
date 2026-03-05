import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Landmark, User as UserIcon, LogOut, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Culture', path: '/culture' },
    { name: 'Heritage Sites', path: '/monuments' },
    { name: 'Virtual Tours', path: '/tours' },
    { name: 'Discussions', path: '/discussions' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-[#f5f2ed] border-b border-[#1a1a1a]/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Landmark className="h-8 w-8 text-[#5A5A40]" />
              <span className="text-xl font-serif font-bold text-[#1a1a1a]">Bharat Heritage Hub</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors relative py-2 ${
                  isActive(link.path) 
                    ? 'text-[#5A5A40]' 
                    : 'text-[#1a1a1a]/70 hover:text-[#5A5A40]'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#5A5A40]"
                    initial={false}
                  />
                )}
              </Link>
            ))}
            {user ? (
              <div className="flex items-center space-x-4">
                <Link
                  to={`/dashboard/${user.role}`}
                  className={`flex items-center space-x-1 text-sm font-medium px-3 py-1 rounded-full transition-all ${
                    location.pathname.startsWith('/dashboard')
                      ? 'bg-[#5A5A40] text-white'
                      : 'text-[#5A5A40] bg-[#5A5A40]/10 hover:bg-[#5A5A40]/20'
                  }`}
                >
                  <UserIcon className="h-4 w-4" />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-sm font-medium text-red-600 hover:text-red-700 p-1 rounded-full hover:bg-red-50 transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className={`px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                  isActive('/login')
                    ? 'bg-[#4a4a35] text-white'
                    : 'bg-[#5A5A40] text-white hover:bg-[#4a4a35]'
                }`}
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#1a1a1a] p-2 rounded-lg hover:bg-[#1a1a1a]/5 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#f5f2ed] border-t border-[#1a1a1a]/10 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 rounded-xl text-base font-medium transition-colors ${
                    isActive(link.path)
                      ? 'bg-[#5A5A40]/10 text-[#5A5A40]'
                      : 'text-[#1a1a1a]/70 hover:text-[#5A5A40] hover:bg-[#1a1a1a]/5'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              {user ? (
                <>
                  <Link
                    to={`/dashboard/${user.role}`}
                    onClick={() => setIsOpen(false)}
                    className={`block px-3 py-2 rounded-xl text-base font-medium transition-colors ${
                      location.pathname.startsWith('/dashboard')
                        ? 'bg-[#5A5A40] text-white'
                        : 'text-[#5A5A40] hover:bg-[#5A5A40]/10'
                    }`}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-3 py-2 text-base font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className={`block px-3 py-2 rounded-xl text-base font-medium transition-colors ${
                    isActive('/login')
                      ? 'bg-[#5A5A40]/10 text-[#5A5A40]'
                      : 'text-[#5A5A40] hover:bg-[#5A5A40]/10'
                  }`}
                >
                  Login
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
