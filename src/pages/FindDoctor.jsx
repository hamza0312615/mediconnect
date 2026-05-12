import { useState, useEffect } from 'react';
import { Search, MapPin, Filter } from 'lucide-react';
import { getDoctors } from '../utils/localStorage';
import DoctorCard from '../components/DoctorCard';
import { motion } from 'framer-motion';

const symptomMap = {
  "chest pain": "Cardiologist", "heart": "Cardiologist", 
  "back pain": "Orthopedic", "bone": "Orthopedic",
  "skin": "Dermatologist", "acne": "Dermatologist", "rash": "Dermatologist",
  "eye": "Ophthalmologist", "vision": "Ophthalmologist",
  "teeth": "Dentist", "tooth": "Dentist",
  "child": "Pediatrician", "baby": "Pediatrician",
  "fever": "General Physician", "cold": "General Physician",
  "cough": "Pulmonologist", "lungs": "Pulmonologist",
  "mental": "Psychiatrist", "anxiety": "Psychiatrist", "depression": "Psychiatrist",
  "stomach": "Gastroenterologist", "digestive": "Gastroenterologist",
  "diabetes": "Endocrinologist", "thyroid": "Endocrinologist",
  "kidney": "Nephrologist", "urine": "Urologist",
  "hair": "Dermatologist",
  "ear": "ENT Specialist", "nose": "ENT Specialist", "throat": "ENT Specialist",
  "brain": "Neurologist", "headache": "Neurologist",
  "joint": "Rheumatologist",
  "cancer": "Oncologist",
  "pregnancy": "Gynecologist", "women": "Gynecologist"
};

const CITIES = ['All', 'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Peshawar', 'Quetta', 'Wah Cantt', 'Multan', 'Faisalabad'];
const CONSULTATION_TYPES = ['All', 'Physical', 'Online', 'Both'];

export default function FindDoctor() {
  const [query, setQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  
  const [doctors, setDoctors] = useState([]);
  const [suggestedSpecialization, setSuggestedSpecialization] = useState(null);

  useEffect(() => {
    setDoctors(getDoctors());
  }, []);

  // Smart Search Logic
  let recommendedDocs = [];
  let otherDocs = [];

  // Analyze query for specialization
  let detectedSpec = null;
  const lowerQuery = query.toLowerCase();
  
  if (lowerQuery.length > 2) {
    for (const [symptom, spec] of Object.entries(symptomMap)) {
      if (lowerQuery.includes(symptom)) {
        detectedSpec = spec;
        break;
      }
    }
  }

  useEffect(() => {
    setSuggestedSpecialization(detectedSpec);
  }, [detectedSpec]);

  // Filter logic
  let filteredDoctors = doctors.filter(doc => {
    const matchCity = selectedCity === 'All' || doc.city === selectedCity;
    const matchType = selectedType === 'All' || doc.consultationType === 'Both' || doc.consultationType === selectedType;
    
    // If no detected specialization from symptoms, do a standard text search
    if (!detectedSpec) {
      const matchText = doc.name.toLowerCase().includes(lowerQuery) || 
                        doc.specialization.toLowerCase().includes(lowerQuery) ||
                        doc.city.toLowerCase().includes(lowerQuery);
      return matchCity && matchType && matchText;
    }
    
    return matchCity && matchType;
  });

  // Prioritize Location and Availability
  filteredDoctors.sort((a, b) => {
    // 1. Sort by Availability (Available first)
    if (a.status === 'Available' && b.status !== 'Available') return -1;
    if (a.status !== 'Available' && b.status === 'Available') return 1;
    
    // 2. Sort by Rating
    return b.rating - a.rating;
  });

  if (detectedSpec) {
    recommendedDocs = filteredDoctors.filter(d => d.specialization === detectedSpec).slice(0, 3);
    const recommendedIds = recommendedDocs.map(d => d.id);
    otherDocs = filteredDoctors.filter(d => !recommendedIds.includes(d.id));
  } else {
    otherDocs = filteredDoctors;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Search Header */}
      <div className="max-w-4xl mx-auto mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">Find Your Doctor</h1>
        
        <div className="glass-dark p-2 rounded-2xl flex flex-col md:flex-row gap-2 shadow-lg">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input 
              type="text" 
              placeholder="Search by symptoms, specialization, or doctor name..."
              className="w-full pl-12 pr-4 py-4 rounded-xl border-none focus:ring-2 focus:ring-blue-500 bg-white shadow-inner"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          
          <div className="w-full md:w-48 relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select 
              className="w-full pl-12 pr-4 py-4 rounded-xl border-none focus:ring-2 focus:ring-blue-500 bg-white appearance-none"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
            >
              {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="w-full md:w-48 relative">
            <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            <select 
              className="w-full pl-12 pr-4 py-4 rounded-xl border-none focus:ring-2 focus:ring-blue-500 bg-white appearance-none"
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
            >
              {CONSULTATION_TYPES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        {/* AI Suggestion Banner */}
        {suggestedSpecialization && recommendedDocs.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100 rounded-2xl p-6 mb-8 shadow-sm"
          >
            <div className="flex items-start space-x-4 mb-6">
              <div className="text-3xl">✨</div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">AI Recommendation</h2>
                <p className="text-gray-600">Based on your search, we suggest seeing a <span className="font-semibold text-blue-600">{suggestedSpecialization}</span>. Here are the top specialists:</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recommendedDocs.map(doc => (
                <DoctorCard key={doc.id} doctor={doc} isAIRecommended={true} />
              ))}
            </div>
          </motion.div>
        )}

        {/* Other Results */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-6">
            {suggestedSpecialization && recommendedDocs.length > 0 ? 'Other Available Doctors' : 'All Doctors'}
            <span className="text-sm font-normal text-gray-500 ml-2">({otherDocs.length} results)</span>
          </h3>
          
          {otherDocs.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
              <Search className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900">No doctors found</h3>
              <p className="text-gray-500">Try adjusting your search filters or check your spelling.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {otherDocs.map(doc => (
                <DoctorCard key={doc.id} doctor={doc} isAIRecommended={false} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
