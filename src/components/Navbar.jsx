import { Link, useNavigate } from 'react-router-dom';
import { getCurrentUser, logoutUser } from '../utils/localStorage';
import { Activity, Menu, X, User } from 'lucide-react';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const user = getCurrentUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 w-full glass shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 text-blue-600">
          <Activity className="h-8 w-8" />
          <span className="text-xl font-bold tracking-tight">MediConnect AI</span>
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Home</Link>
          <Link to="/find-doctor" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">Find Doctor</Link>
          <Link to="/about" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">About</Link>
          
          {user ? (
            <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-gray-200">
              {user.role === 'Doctor' ? (
                <Link to="/doctor-dashboard" className="text-blue-600 hover:text-blue-700 font-semibold">Dashboard</Link>
              ) : null}
              <div className="flex items-center space-x-2 text-sm font-medium text-gray-700 bg-gray-50 px-3 py-1.5 rounded-full border border-gray-100">
                <User className="w-4 h-4 text-blue-500" />
                <span>{user.name}</span>
              </div>
              <button 
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-bold text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-3 ml-2 pl-4 border-l border-gray-200">
              <Link to="/auth" className="px-5 py-2.5 text-sm font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-200">
                Log In / Sign Up
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden p-2 text-gray-600" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden glass absolute w-full border-t border-gray-100 py-4 px-4 flex flex-col space-y-4">
          <Link to="/" onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-blue-600 font-medium">Home</Link>
          <Link to="/find-doctor" onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-blue-600 font-medium">Find Doctor</Link>
          <Link to="/about" onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-blue-600 font-medium">About</Link>
          
          <div className="h-px bg-gray-100 my-2"></div>
          
          {user ? (
            <>
              {user.role === 'Doctor' && (
                <Link to="/doctor-dashboard" onClick={() => setIsOpen(false)} className="text-blue-600 hover:text-blue-700 font-semibold">Doctor Dashboard</Link>
              )}
              <div className="flex items-center space-x-2 text-gray-700 font-medium py-2">
                <User className="w-5 h-5 text-blue-500" />
                <span>Logged in as {user.name}</span>
              </div>
              <button 
                onClick={() => { handleLogout(); setIsOpen(false); }}
                className="w-full text-left px-4 py-3 text-red-600 font-bold bg-red-50 rounded-xl"
              >
                Sign Out
              </button>
            </>
          ) : (
            <Link to="/auth" onClick={() => setIsOpen(false)} className="w-full text-center px-4 py-3 text-white font-bold bg-blue-600 rounded-xl shadow-md">
              Log In / Sign Up
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
