import { Activity, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 pt-12 pb-8 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link to="/" className="flex items-center space-x-2 text-blue-600">
            <Activity className="h-6 w-6" />
            <span className="text-xl font-bold tracking-tight">MediConnect AI</span>
          </Link>
          <p className="text-gray-500 text-sm">
            Pakistan's smartest healthcare platform connecting patients with the right doctors instantly.
          </p>
        </div>
        
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-500">
            <li><Link to="/find-doctor" className="hover:text-blue-600">Find a Doctor</Link></li>
            <li><Link to="/doctor-register" className="hover:text-blue-600">For Doctors</Link></li>
            <li><Link to="/about" className="hover:text-blue-600">About Us</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Specialties</h3>
          <ul className="space-y-2 text-sm text-gray-500">
            <li>Cardiology</li>
            <li>Neurology</li>
            <li>Orthopedics</li>
            <li>Pediatrics</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Contact</h3>
          <ul className="space-y-2 text-sm text-gray-500">
            <li className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>+92 300 1234567</span>
            </li>
            <li className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>support@mediconnect.pk</span>
            </li>
            <li className="flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span>Karachi, Pakistan</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-gray-100 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} MediConnect AI. All rights reserved.
      </div>
    </footer>
  );
}
