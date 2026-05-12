import { Activity, Shield, Users, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <div className="text-center mb-16">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-20 h-20 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-600"
        >
          <Activity className="h-10 w-10" />
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
        >
          About MediConnect AI
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-gray-600 max-w-2xl mx-auto"
        >
          Revolutionizing healthcare access in Pakistan through artificial intelligence and seamless connectivity.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            In Pakistan, finding the right specialist can often be a daunting and time-consuming process. Our mission is to bridge the gap between patients and healthcare providers by utilizing cutting-edge AI technology to make smart recommendations, ensuring every patient gets the right care at the right time.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Whether you're looking for an online consultation from the comfort of your home or a physical appointment in your city, MediConnect AI makes the process transparent, instant, and hassle-free.
          </p>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 border border-blue-100">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Core Values</h3>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3">
              <Shield className="h-6 w-6 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-gray-900">Trust & Security</strong>
                <span className="text-gray-600 text-sm">Verified medical professionals and secure data handling.</span>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <Activity className="h-6 w-6 text-cyan-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-gray-900">Smart Healthcare</strong>
                <span className="text-gray-600 text-sm">AI-driven symptom analysis for accurate specialist matching.</span>
              </div>
            </li>
            <li className="flex items-start space-x-3">
              <Users className="h-6 w-6 text-indigo-600 flex-shrink-0 mt-0.5" />
              <div>
                <strong className="block text-gray-900">Accessibility</strong>
                <span className="text-gray-600 text-sm">Making quality healthcare accessible across all cities in Pakistan.</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
