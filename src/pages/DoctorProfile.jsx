import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { getDoctorById, getCurrentUser } from '../utils/localStorage';
import { MapPin, Monitor, Building2, Star, Clock, User, CheckCircle2, MessageSquare, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import Chatbot from '../components/Chatbot';
import AppointmentModal from '../components/AppointmentModal';

export default function DoctorProfile() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const [doctor, setDoctor] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isBookOpen, setIsBookOpen] = useState(false);
  const navigate = useNavigate();
  const user = getCurrentUser();

  useEffect(() => {
    const doc = getDoctorById(id);
    setDoctor(doc);
    
    // Auto-open booking if query param exists
    if (searchParams.get('book') === 'true') {
      handleBookClick();
    }
  }, [id, searchParams]);

  const handleBookClick = () => {
    if (!user) {
      toast.error('Please log in or create an account to book an appointment.');
      navigate('/auth');
      return;
    }
    setIsBookOpen(true);
  };

  if (!doctor) {
    return <div className="container mx-auto px-4 py-20 text-center">Loading or Doctor not found...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {/* Header Cover */}
        <div className="h-32 md:h-48 bg-gradient-to-r from-blue-600 to-cyan-500"></div>
        
        {/* Profile Info */}
        <div className="px-6 md:px-12 pb-12 relative">
          <div className="flex flex-col md:flex-row gap-6 md:items-end relative -mt-16 md:-mt-24 mb-8 z-10">
            <div className="shrink-0 w-32 h-32 md:w-48 md:h-48 rounded-full bg-white p-2 shadow-xl mx-auto md:mx-0 transition-transform hover:scale-105 duration-300">
              <div className="w-full h-full rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center overflow-hidden">
                {doctor.photo ? (
                  <img src={doctor.photo} alt={doctor.name} className="w-full h-full object-cover" />
                ) : (
                  <User className="h-16 w-16 md:h-24 md:w-24 text-blue-400" />
                )}
              </div>
            </div>
            
            <div className="flex-1 pb-0 md:pb-4 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">
                <div className="flex flex-col items-center md:items-start">
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-none mt-1 tracking-tight">{doctor.name}</h1>
                    {doctor.status === 'Available' && <CheckCircle2 className="h-8 w-8 text-green-500 flex-shrink-0" />}
                  </div>
                  <div className="text-xl text-blue-600 font-semibold mb-3">{doctor.specialization}</div>
                  <div className="flex items-center space-x-1 bg-yellow-50 border border-yellow-100 text-yellow-700 px-4 py-1.5 rounded-full text-sm font-bold w-max shadow-sm">
                    <Star className="h-4 w-4 fill-current" />
                    <span>{doctor.rating} ({doctor.appointmentsCount}+ Reviews)</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button 
                    onClick={() => setIsChatOpen(true)}
                    className="flex-1 md:flex-none flex items-center justify-center space-x-2 px-6 py-3 bg-blue-50 text-blue-600 font-medium rounded-xl hover:bg-blue-100 transition-colors"
                  >
                    <MessageSquare className="h-5 w-5" />
                    <span>Chat with AI</span>
                  </button>
                  <button 
                    onClick={handleBookClick}
                    className="flex-1 md:flex-none flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold rounded-xl shadow-md hover:shadow-lg transition-all"
                  >
                    <Calendar className="h-5 w-5" />
                    <span>Book Now</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-4">About the Doctor</h2>
                <p className="text-gray-600 leading-relaxed text-lg">{doctor.bio}</p>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-4">Consultation Info</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-2xl flex items-center space-x-4 border border-gray-100">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                      <Clock className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Experience</div>
                      <div className="font-semibold text-gray-900">{doctor.experience} Years</div>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-gray-50 rounded-2xl flex items-center space-x-4 border border-gray-100">
                    <div className="p-3 bg-cyan-100 text-cyan-600 rounded-xl">
                      {doctor.consultationType === 'Online' ? <Monitor className="h-6 w-6" /> : <Building2 className="h-6 w-6" />}
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Consultation</div>
                      <div className="font-semibold text-gray-900">{doctor.consultationType}</div>
                    </div>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-2xl flex items-center space-x-4 border border-gray-100 sm:col-span-2">
                    <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
                      <MapPin className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500">Location</div>
                      <div className="font-semibold text-gray-900">{doctor.city}</div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-blue-50/50 rounded-3xl border border-blue-100">
                <h3 className="font-bold text-gray-900 mb-4">Booking Details</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-4 border-b border-gray-200">
                    <span className="text-gray-600">Consultation Fee</span>
                    <span className="font-bold text-xl text-gray-900">Rs. {doctor.fee}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 block mb-2">Availability</span>
                    <span className="font-medium text-gray-900 bg-white px-3 py-2 rounded-lg border border-gray-200 block text-center">
                      {doctor.availability}
                    </span>
                  </div>
                  <div className="pt-4">
                    <div className="text-sm text-gray-500 flex items-center justify-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>Estimated Wait: ~15 min</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AppointmentModal doctor={doctor} isOpen={isBookOpen} onClose={() => setIsBookOpen(false)} />
      <Chatbot doctor={doctor} isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}
