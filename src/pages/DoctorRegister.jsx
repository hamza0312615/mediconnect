import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addDoctor, setRole } from '../utils/localStorage';
import { motion } from 'framer-motion';
import { UserPlus, Image as ImageIcon } from 'lucide-react';

const SPECIALIZATIONS = [
  'Cardiologist', 'Dermatologist', 'Orthopedic', 'Pediatrician', 
  'General Physician', 'Psychiatrist', 'ENT Specialist', 'Dentist', 
  'Gynecologist', 'Neurologist', 'Ophthalmologist', 'Pulmonologist', 
  'Gastroenterologist', 'Endocrinologist', 'Nephrologist', 'Urologist', 
  'Rheumatologist', 'Oncologist', 'General Surgeon', 'Plastic Surgeon'
];

const CITIES = [
  'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Peshawar', 
  'Quetta', 'Wah Cantt', 'Multan', 'Faisalabad'
];

export default function DoctorRegister() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '', specialization: SPECIALIZATIONS[0], city: CITIES[0],
    consultationType: 'Both', experience: '', fee: '', 
    availability: '', bio: '', photo: ''
  });

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newDoc = {
      ...formData,
      name: formData.name.startsWith('Dr.') ? formData.name : `Dr. ${formData.name}`,
      experience: parseInt(formData.experience),
      fee: parseInt(formData.fee),
      rating: 5.0,
      status: 'Available',
      appointmentsCount: 0
    };
    
    addDoctor(newDoc);
    setRole('Doctor');
    navigate('/doctor-dashboard');
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden"
      >
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-8 text-white text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
            <UserPlus className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold mb-2">Join MediConnect AI</h1>
          <p className="text-blue-100">Register as a doctor and start consulting patients instantly.</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex flex-col items-center mb-8">
              <div className="w-32 h-32 rounded-full border-4 border-gray-100 bg-gray-50 flex items-center justify-center overflow-hidden mb-4 relative group cursor-pointer">
                {formData.photo ? (
                  <img src={formData.photo} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <ImageIcon className="h-10 w-10 text-gray-400" />
                )}
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-white text-sm font-medium">Upload Photo</span>
                </div>
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <input required type="text" placeholder="e.g. Ayesha Khan" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                  value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Specialization</label>
                <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                  value={formData.specialization} onChange={e => setFormData({...formData, specialization: e.target.value})}>
                  {SPECIALIZATIONS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">City</label>
                <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                  value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})}>
                  {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Consultation Type</label>
                <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                  value={formData.consultationType} onChange={e => setFormData({...formData, consultationType: e.target.value})}>
                  <option value="Both">Both (Physical & Online)</option>
                  <option value="Physical">Physical Only</option>
                  <option value="Online">Online Only</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Experience (Years)</label>
                <input required type="number" min="0" placeholder="e.g. 5" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                  value={formData.experience} onChange={e => setFormData({...formData, experience: e.target.value})} />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Consultation Fee (PKR)</label>
                <input required type="number" min="0" step="100" placeholder="e.g. 1500" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                  value={formData.fee} onChange={e => setFormData({...formData, fee: e.target.value})} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Availability Slots</label>
              <input required type="text" placeholder="e.g. Mon-Fri 9am-5pm" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                value={formData.availability} onChange={e => setFormData({...formData, availability: e.target.value})} />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">Professional Bio</label>
              <textarea required rows="3" placeholder="Briefly describe your experience and expertise..." className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})}></textarea>
            </div>

            <button type="submit" className="w-full py-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5">
              Complete Registration
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
