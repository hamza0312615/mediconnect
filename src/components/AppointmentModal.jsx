import { useState, useEffect } from 'react';
import { X, Calendar as CalendarIcon, Clock as ClockIcon } from 'lucide-react';
import { addAppointment, isSlotAvailable, getCurrentUser } from '../utils/localStorage';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

export default function AppointmentModal({ doctor, isOpen, onClose }) {
  const user = getCurrentUser();
  const [formData, setFormData] = useState({
    patientName: user ? user.name : '',
    phone: '',
    email: user ? user.email : '',
    problem: '',
    date: new Date().toISOString().split('T')[0], // Default to today
    timeSlot: '',
    type: doctor?.consultationType === 'Both' ? 'Physical' : doctor?.consultationType || 'Physical'
  });
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [availableSlots, setAvailableSlots] = useState([]);

  // Generate dynamic slots when date changes
  useEffect(() => {
    if (!doctor || !formData.date) return;

    // Standard working hours 9 AM to 5 PM
    const allSlots = [
      "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", 
      "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
    ];

    // Check which ones are available
    const slots = allSlots.filter(slot => isSlotAvailable(doctor.id, formData.date, slot));
    setAvailableSlots(slots);
    
    // Auto-select the first available slot
    if (slots.length > 0) {
      setFormData(prev => ({ ...prev, timeSlot: slots[0] }));
    } else {
      setFormData(prev => ({ ...prev, timeSlot: '' }));
    }
  }, [doctor, formData.date]);

  if (!isOpen || !doctor) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    if (!formData.timeSlot) {
      toast.error('No available slots for this date. Please select another date.');
      return;
    }

    // Double check conflict right before booking
    if (!isSlotAvailable(doctor.id, formData.date, formData.timeSlot)) {
      toast.error(`Sorry, ${formData.timeSlot} was just booked. Please select another slot.`);
      // Refresh slots
      const allSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"];
      setAvailableSlots(allSlots.filter(slot => isSlotAvailable(doctor.id, formData.date, slot)));
      return;
    }

    const newAppt = {
      doctorId: doctor.id,
      doctorName: doctor.name,
      ...formData,
      bookingDate: new Date().toISOString()
    };
    addAppointment(newAppt);
    
    // Real Email Delivery via Formspree
    if (formData.email) {
      try {
        const response = await fetch("https://formspree.io/f/mnjwwvlp", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            "Patient Name": formData.patientName,
            "Patient Email": formData.email,
            "Phone Number": formData.phone,
            "Doctor Name": doctor.name,
            "Appointment Date": formData.date,
            "Time Slot": formData.timeSlot,
            "Consultation Fee": `Rs. ${doctor.fee}`,
            "Problem/Description": formData.problem || "None provided",
          }),
        });

        if (response.ok) {
          toast.success(`📧 Email confirmation sent to ${formData.email}!`);
        } else {
          throw new Error("Formspree response not ok");
        }
      } catch (error) {
        console.error("Formspree Error:", error);
        toast.error("Booking confirmed, but email delivery failed. Check console.");
      }
    }

    setIsSuccess(true);
    setIsSubmitting(false);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 2500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative"
        >
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
          >
            <X className="h-6 w-6" />
          </button>

          {isSuccess ? (
            <div className="p-8 text-center flex flex-col items-center justify-center space-y-4 h-full">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-4"
              >
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              </motion.div>
              <h2 className="text-2xl font-bold text-gray-900">Booking Confirmed!</h2>
              <p className="text-gray-600">Your appointment with {doctor.name} has been booked.</p>
              <p className="text-sm text-gray-400">Booking ID: #{Math.floor(Math.random() * 100000)}</p>
            </div>
          ) : (
            <div className="p-6 md:p-8">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Book Appointment</h2>
                <p className="text-gray-500">with {doctor.name}</p>
              </div>

              <div className="bg-blue-50 text-blue-800 px-4 py-3 rounded-lg mb-6 text-sm flex items-start space-x-3 border border-blue-100">
                <span className="text-xl">✨</span>
                <div>
                  <span className="font-semibold">Smart Scheduling:</span> 
                  {availableSlots.length > 0 ? 
                    ` The earliest available slot on this date is ${availableSlots[0]}. We've pre-filled it for you.` 
                    : ' Fully booked on this date. Please select another day.'}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700">Patient Name</label>
                    <input required type="text" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition" 
                      value={formData.patientName} onChange={e => setFormData({...formData, patientName: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700">Phone</label>
                    <input required type="tel" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                      value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Email (Optional)</label>
                  <input type="email" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-1"><CalendarIcon className="h-3 w-3"/> Date</label>
                    <input required type="date" min={new Date().toISOString().split('T')[0]} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                      value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-gray-700 flex items-center gap-1"><ClockIcon className="h-3 w-3"/> Time Slot</label>
                    <select required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition disabled:bg-gray-100"
                      value={formData.timeSlot} onChange={e => setFormData({...formData, timeSlot: e.target.value})}
                      disabled={availableSlots.length === 0}
                    >
                      {availableSlots.length > 0 ? (
                        availableSlots.map(slot => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))
                      ) : (
                        <option value="">No Slots Available</option>
                      )}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Consultation Type</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                      value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}
                      disabled={doctor.consultationType !== 'Both'}
                    >
                      {doctor.consultationType === 'Both' ? (
                        <><option value="Physical">Physical</option><option value="Online">Online</option></>
                      ) : (
                        <option value={doctor.consultationType}>{doctor.consultationType}</option>
                      )}
                    </select>
                  </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-gray-700">Brief Description of Problem</label>
                  <textarea required rows="2" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                    value={formData.problem} onChange={e => setFormData({...formData, problem: e.target.value})}></textarea>
                </div>

                <div className="pt-4">
                  <button disabled={isSubmitting} type="submit" className="w-full py-3 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-70 flex items-center justify-center">
                    {isSubmitting ? (
                      <span className="flex items-center gap-2"><div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div> Processing...</span>
                    ) : (
                      `Confirm Appointment (Rs. ${doctor.fee})`
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
