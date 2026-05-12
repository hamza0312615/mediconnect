import { MapPin, Monitor, Building2, Star, Clock, User, CheckCircle2, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function DoctorCard({ doctor, isAIRecommended }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`glass rounded-xl p-6 relative overflow-hidden group hover:shadow-xl transition-all ${
        isAIRecommended ? 'border-2 border-blue-400' : ''
      }`}
    >
      {isAIRecommended && (
        <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg flex items-center space-x-1">
          <span>✨ AI Recommended</span>
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-6">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center border-4 border-white shadow-sm overflow-hidden">
            {doctor.photo ? (
              <img src={doctor.photo} alt={doctor.name} className="w-full h-full object-cover" />
            ) : (
              <User className="h-10 w-10 text-blue-400" />
            )}
          </div>
        </div>

        {/* Info */}
        <div className="flex-grow space-y-3">
          <div>
            <div className="flex justify-between items-start">
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                {doctor.name}
              </h3>
              <div className="flex items-center space-x-1 bg-yellow-100 text-yellow-700 px-2 py-1 rounded-md text-sm font-medium">
                <Star className="h-4 w-4 fill-current" />
                <span>{doctor.rating}</span>
              </div>
            </div>
            <div className="text-blue-600 font-medium">{doctor.specialization}</div>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <MapPin className="h-4 w-4" />
              <span>{doctor.city}</span>
            </div>
            <div className="flex items-center space-x-1">
              {doctor.consultationType === 'Online' ? <Monitor className="h-4 w-4" /> : 
               doctor.consultationType === 'Physical' ? <Building2 className="h-4 w-4" /> : 
               <><Monitor className="h-4 w-4" /><Building2 className="h-4 w-4" /></>}
              <span>{doctor.consultationType}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{doctor.experience} yrs exp</span>
            </div>
          </div>

          <p className="text-sm text-gray-500 line-clamp-2">{doctor.bio}</p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center space-x-4">
              <div className="font-semibold text-gray-900">Rs. {doctor.fee}</div>
              <div className="flex items-center space-x-1 text-sm">
                {doctor.status === 'Available' ? (
                  <><CheckCircle2 className="h-4 w-4 text-green-500" /><span className="text-green-600">Available</span></>
                ) : (
                  <><XCircle className="h-4 w-4 text-red-500" /><span className="text-red-600">Busy</span></>
                )}
              </div>
            </div>
            
            <div className="flex gap-2">
              <Link 
                to={`/doctor/${doctor.id}`}
                className="px-4 py-2 bg-blue-50 text-blue-600 font-medium rounded-lg hover:bg-blue-100 transition-colors"
              >
                View Profile
              </Link>
              <Link 
                to={`/doctor/${doctor.id}?book=true`}
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-medium rounded-lg hover:shadow-lg transition-all"
              >
                Book
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
