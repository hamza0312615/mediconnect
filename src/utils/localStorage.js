import { initialDoctors } from '../data/mockData';

// Initialization
export const initStorage = () => {
  if (!localStorage.getItem('mc_doctors')) {
    localStorage.setItem('mc_doctors', JSON.stringify(initialDoctors));
  }
  if (!localStorage.getItem('mc_patients')) {
    localStorage.setItem('mc_patients', JSON.stringify([]));
  }
  if (!localStorage.getItem('mc_appointments')) {
    localStorage.setItem('mc_appointments', JSON.stringify([]));
  }
  if (!localStorage.getItem('mc_chats')) {
    localStorage.setItem('mc_chats', JSON.stringify({}));
  }
  if (!localStorage.getItem('mc_users')) {
    localStorage.setItem('mc_users', JSON.stringify([]));
  }
};

// Legacy Role (Will be phased out or mapped to current user)
export const setRole = (role) => localStorage.setItem('mc_role', role);
export const getRole = () => localStorage.getItem('mc_role');

// User Authentication
export const getUsers = () => JSON.parse(localStorage.getItem('mc_users')) || [];
export const getCurrentUser = () => JSON.parse(localStorage.getItem('mc_current_user')) || null;
export const logoutUser = () => {
  localStorage.removeItem('mc_current_user');
  localStorage.removeItem('mc_role'); // Clear legacy role
};

export const registerUser = (userData) => {
  const users = getUsers();
  // Check if email already exists
  if (users.find(u => u.email === userData.email)) {
    throw new Error('Email already exists');
  }

  const isDoctor = userData.role === 'Doctor';
  const newId = isDoctor ? `doc_${Date.now()}` : `pat_${Date.now()}`;
  
  const newUser = {
    id: newId,
    name: userData.name,
    email: userData.email,
    password: userData.password, // In a real app, hash this!
    role: userData.role,
  };

  users.push(newUser);
  localStorage.setItem('mc_users', JSON.stringify(users));

  // If it's a doctor, also create a default doctor profile
  if (isDoctor) {
    const doctors = getDoctors();
    doctors.push({
      id: newId,
      name: `Dr. ${userData.name}`,
      specialization: userData.specialization || 'General Physician',
      city: userData.city || 'Karachi',
      consultationType: 'Both',
      fee: 1000,
      rating: 0,
      appointmentsCount: 0,
      status: 'Available',
      about: 'New doctor on MediConnect AI.',
    });
    localStorage.setItem('mc_doctors', JSON.stringify(doctors));
  }

  return newUser;
};

export const loginUser = (email, password) => {
  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    throw new Error('Invalid email or password');
  }
  
  // Set session
  localStorage.setItem('mc_current_user', JSON.stringify({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  }));
  setRole(user.role); // maintain legacy compatibility
  return user;
};

// Doctors
export const getDoctors = () => JSON.parse(localStorage.getItem('mc_doctors')) || [];
export const getDoctorById = (id) => getDoctors().find((d) => d.id === id);
export const addDoctor = (doctor) => {
  const doctors = getDoctors();
  const newDoctor = { ...doctor, id: `doc_${Date.now()}` };
  doctors.push(newDoctor);
  localStorage.setItem('mc_doctors', JSON.stringify(doctors));
  return newDoctor;
};

// Appointments
export const getAppointments = () => JSON.parse(localStorage.getItem('mc_appointments')) || [];
export const getDoctorAppointments = (doctorId) => getAppointments().filter((a) => a.doctorId === doctorId);
export const addAppointment = (appointment) => {
  const appointments = getAppointments();
  const newAppointment = { ...appointment, id: `app_${Date.now()}`, status: 'pending' };
  appointments.push(newAppointment);
  localStorage.setItem('mc_appointments', JSON.stringify(appointments));
  return newAppointment;
};

// Check if a specific time slot is available for a doctor on a given date
export const isSlotAvailable = (doctorId, date, timeSlot) => {
  const appointments = getAppointments();
  // An appointment conflicts if it's for the same doctor, same date, same timeSlot
  const conflict = appointments.find(
    (a) => a.doctorId === doctorId && a.date === date && a.timeSlot === timeSlot
  );
  return !conflict; // Available if no conflict found
};

// Chats (Format: { doctorId: [ { role: 'user', content: '...' }, { role: 'model', content: '...' } ] })
export const getChatHistory = (doctorId) => {
  const chats = JSON.parse(localStorage.getItem('mc_chats')) || {};
  return chats[doctorId] || [];
};

export const saveChatHistory = (doctorId, newMessages) => {
  const chats = JSON.parse(localStorage.getItem('mc_chats')) || {};
  chats[doctorId] = newMessages;
  localStorage.setItem('mc_chats', JSON.stringify(chats));
};
