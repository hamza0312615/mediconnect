import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { User, UserPlus, Mail, Lock, Stethoscope, ArrowRight } from 'lucide-react';
import { loginUser, registerUser } from '../utils/localStorage';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('Patient'); // 'Patient' or 'Doctor'
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    specialization: 'General Physician',
    city: 'Karachi'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const user = loginUser(formData.email, formData.password);
        toast.success(`Welcome back, ${user.name}!`);
        navigate(user.role === 'Doctor' ? '/doctor-dashboard' : '/find-doctor');
      } else {
        const user = registerUser({ ...formData, role });
        toast.success('Account created successfully!');
        // Auto login
        loginUser(formData.email, formData.password);
        navigate(user.role === 'Doctor' ? '/doctor-dashboard' : '/find-doctor');
      }
    } catch (err) {
      toast.error(err.message || 'Authentication failed');
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100"
      >
        <div className="p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-gray-500 mt-2">
              {isLogin ? 'Enter your details to access your account' : 'Join MediConnect AI today'}
            </p>
          </div>

          {!isLogin && (
            <div className="flex bg-gray-100 p-1 rounded-xl mb-6">
              <button
                type="button"
                className={`flex-1 py-2 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${role === 'Patient' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-900'}`}
                onClick={() => setRole('Patient')}
              >
                <User className="w-4 h-4" /> Patient
              </button>
              <button
                type="button"
                className={`flex-1 py-2 text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-all ${role === 'Doctor' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-900'}`}
                onClick={() => setRole('Doctor')}
              >
                <Stethoscope className="w-4 h-4" /> Doctor
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input required type="text" placeholder="John Doe"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
              </div>
            )}

            {!isLogin && role === 'Doctor' && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Specialization</label>
                  <select required className="w-full px-3 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.specialization} onChange={e => setFormData({...formData, specialization: e.target.value})}>
                    <option>General Physician</option>
                    <option>Cardiologist</option>
                    <option>Neurologist</option>
                    <option>Dermatologist</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">City</label>
                  <select required className="w-full px-3 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
                    value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})}>
                    <option>Karachi</option>
                    <option>Lahore</option>
                    <option>Islamabad</option>
                  </select>
                </div>
              </div>
            )}

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input required type="email" placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input required type="password" placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />
              </div>
            </div>

            <button type="submit" className="w-full py-3 px-4 mt-6 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold rounded-xl shadow-lg hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2">
              {isLogin ? <><User className="w-5 h-5"/> Sign In</> : <><UserPlus className="w-5 h-5"/> Create Account</>}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-gray-600">
              {isLogin ? "Don't have an account?" : "Already have an account?"}
              <button 
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="ml-2 font-semibold text-blue-600 hover:text-blue-700 hover:underline inline-flex items-center"
              >
                {isLogin ? 'Sign Up' : 'Log In'} <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
