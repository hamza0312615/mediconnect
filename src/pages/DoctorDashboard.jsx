import { useState, useEffect } from 'react';
import { getDoctors, getAppointments } from '../utils/localStorage';
import { Calendar, Users, MessageSquare, ToggleLeft, ToggleRight, CheckCircle, Clock } from 'lucide-react';
import DoctorCard from '../components/DoctorCard';
import { motion } from 'framer-motion';

export default function DoctorDashboard() {
  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    // In a real app, this would use the logged-in doctor's ID.
    // For MVP, we'll just get the most recently added doctor (last one in list)
    // or assume the first one if we can't find a new one.
    const docs = getDoctors();
    const myDoc = docs[docs.length - 1]; // Assume the current user is the last registered
    setDoctor(myDoc);

    if (myDoc) {
      const allAppts = getAppointments();
      setAppointments(allAppts.filter(a => a.doctorId === myDoc.id));
    }
  }, []);

  const toggleStatus = () => {
    // Note: In MVP we aren't saving this status back to localStorage right now, 
    // but in a full app we'd update it.
    setDoctor({ ...doctor, status: doctor.status === 'Available' ? 'Busy' : 'Available' });
  };

  if (!doctor) return <div className="p-20 text-center">Loading dashboard...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Doctor Dashboard</h1>
          <p className="text-gray-600">Welcome back, {doctor.name}</p>
        </div>
        
        <div className="flex items-center space-x-3 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
          <span className="font-medium text-gray-700">Status:</span>
          <button onClick={toggleStatus} className="flex items-center space-x-2 focus:outline-none">
            {doctor.status === 'Available' ? (
              <><ToggleRight className="h-8 w-8 text-green-500" /><span className="text-green-600 font-bold">Available</span></>
            ) : (
              <><ToggleLeft className="h-8 w-8 text-red-500" /><span className="text-red-600 font-bold">Busy</span></>
            )}
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-700">Total Appointments</h3>
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Calendar className="h-5 w-5" /></div>
          </div>
          <div className="text-3xl font-bold text-gray-900">{appointments.length}</div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-700">Patients Reached</h3>
            <div className="p-2 bg-cyan-50 text-cyan-600 rounded-lg"><Users className="h-5 w-5" /></div>
          </div>
          <div className="text-3xl font-bold text-gray-900">{appointments.length > 0 ? new Set(appointments.map(a => a.patientName)).size : 0}</div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-700">Unread Messages</h3>
            <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><MessageSquare className="h-5 w-5" /></div>
          </div>
          <div className="text-3xl font-bold text-gray-900">0</div>
        </motion.div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold text-gray-900">Incoming Appointments</h2>
          {appointments.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl text-center border border-gray-100">
              <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No appointments yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments.slice().reverse().map((appt, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h3 className="font-bold text-gray-900">{appt.patientName}</h3>
                    <div className="text-sm text-gray-500 space-y-1 mt-1">
                      <div className="flex items-center space-x-2"><Clock className="h-4 w-4" /> <span>{appt.date} at {appt.timeSlot}</span></div>
                      <div>Type: <span className="font-medium text-gray-700">{appt.type}</span></div>
                      <div>Phone: {appt.phone}</div>
                    </div>
                  </div>
                  <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm max-w-xs">
                    <span className="font-semibold block mb-1">Problem:</span>
                    {appt.problem}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-6">Profile Preview</h2>
          <DoctorCard doctor={doctor} isAIRecommended={false} />
        </div>
      </div>
    </div>
  );
}
