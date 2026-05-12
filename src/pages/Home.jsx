import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Activity, Heart, Shield, ArrowRight, UserPlus, CalendarCheck, MessageSquare, Star, Brain, Stethoscope, Eye, Bone, Smartphone, ChevronRight } from 'lucide-react';
import AnimatedCounter from '../components/AnimatedCounter';
import HomeChatbot from '../components/HomeChatbot';

export default function Home() {

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50/80 to-transparent"></div>
          {/* Abstract blobs */}
          <div className="absolute top-20 right-20 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-40 w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center justify-center min-h-[70vh]">
          <div className="max-w-4xl mx-auto text-center w-full flex flex-col items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-blue-600 font-medium text-sm mb-6 border border-blue-100"
            >
              <span className="flex h-2.5 w-2.5 rounded-full bg-blue-600 mr-2 shadow-[0_0_8px_rgba(37,99,235,0.6)]"></span>
              Smart Doctor Connect Platform for Pakistan
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-8"
            >
              Find the Right Doctor, <span className="text-gradient">Instantly</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed"
            >
              AI-powered healthcare platform connecting you with Pakistan's top specialists. Smart matching, instant booking, and seamless care.
            </motion.p>

            {/* Call to Action */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/find-doctor" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-2 hover:scale-105">
                <Search className="w-5 h-5" /> Find Your Specialist
              </Link>
              <Link to="/auth" className="px-8 py-4 bg-white text-gray-900 font-bold rounded-2xl shadow-xl shadow-gray-200/50 hover:bg-gray-50 transition-all flex items-center justify-center gap-2 hover:scale-105 border border-gray-100">
                <UserPlus className="w-5 h-5" /> Create Account
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Top Specialties Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">Top Specialties</h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">Explore doctors across a wide range of medical fields.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { name: 'Cardiology', icon: Heart, color: 'text-red-500', bg: 'bg-red-50' },
              { name: 'Neurology', icon: Brain, color: 'text-purple-500', bg: 'bg-purple-50' },
              { name: 'General', icon: Stethoscope, color: 'text-blue-500', bg: 'bg-blue-50' },
              { name: 'Orthopedics', icon: Bone, color: 'text-orange-500', bg: 'bg-orange-50' },
            ].map((spec, i) => (
              <motion.div 
                key={spec.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-8 rounded-[2rem] border border-gray-100 hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-500/10 transition-all text-center cursor-pointer bg-white"
              >
                <div className={`w-20 h-20 mx-auto rounded-3xl ${spec.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <spec.icon className={`w-10 h-10 ${spec.color}`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{spec.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gray-50/50 border-y border-gray-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">How It Works</h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">Your journey to better health in three simple steps.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-blue-100 via-blue-300 to-blue-100 -translate-y-1/2 z-0"></div>
            
            {[
              { step: '01', title: 'Sign Up', desc: 'Create your free account as a patient or doctor.', icon: UserPlus },
              { step: '02', title: 'Find or Ask AI', desc: 'Search for doctors or let our AI suggest the best match.', icon: Search },
              { step: '03', title: 'Book & Connect', desc: 'Instantly schedule an appointment and get care.', icon: CalendarCheck },
            ].map((item, i) => (
              <motion.div 
                key={item.step}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="relative z-10 flex flex-col items-center text-center bg-white p-8 rounded-3xl shadow-xl border border-gray-100"
              >
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl mb-6 shadow-lg shadow-blue-500/30">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Patient Testimonials */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">Patient Stories</h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">Hear what our users have to say about MediConnect AI.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah Ali', text: 'The AI chatbot perfectly understood my symptoms and suggested the best doctor. Booked instantly!' },
              { name: 'Omer Tariq', text: 'Cleanest interface ever. I booked an appointment for my mother within seconds. Highly recommend.' },
              { name: 'Fatima Khan', text: 'As a busy professional, the smart scheduling saved me hours. A truly premium healthcare experience.' },
            ].map((t, i) => (
              <motion.div 
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-white p-8 rounded-[2rem] shadow-xl shadow-blue-500/5 border border-blue-50 hover:-translate-y-2 transition-all hover:shadow-2xl hover:shadow-blue-500/10"
              >
                <div className="flex items-center space-x-1 mb-6 text-yellow-400">
                  {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-gray-600 mb-6 text-lg italic">"{t.text}"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">{t.name}</h4>
                    <p className="text-sm text-gray-500">Verified Patient</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12">
            <AnimatedCounter end={500} suffix="+" label="Doctors Registered" />
            <AnimatedCounter end={10000} suffix="+" label="Patients Helped" />
            <AnimatedCounter end={50} suffix="+" label="Cities Covered" />
            <AnimatedCounter end={4.8} suffix="★" label="Average Rating" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50/50">
        <div className="container mx-auto px-4 text-center max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-16">Why Choose MediConnect AI?</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                <Search className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">Smart AI Search</h3>
              <p className="text-gray-500">Describe your symptoms and our AI will suggest the right specialist for you instantly.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-cyan-100 rounded-2xl flex items-center justify-center text-cyan-600">
                <Heart className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">Verified Doctors</h3>
              <p className="text-gray-500">Access a curated network of top-rated, PMDC verified medical professionals across Pakistan.</p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600">
                <Shield className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold">Secure Booking</h3>
              <p className="text-gray-500">Book physical or online consultations securely with instant confirmations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-cyan-500 overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="md:w-1/2 text-white"
            >
              <h2 className="text-3xl md:text-5xl font-extrabold mb-6">Take Your Health Anywhere</h2>
              <p className="text-xl text-blue-100 mb-8 max-w-lg">
                Download the MediConnect AI mobile app to book appointments, manage your profile, and chat with your doctor on the go.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="flex items-center space-x-3 bg-black text-white px-6 py-3 rounded-xl hover:bg-gray-900 transition-colors">
                  <Smartphone className="w-6 h-6" />
                  <div className="text-left">
                    <div className="text-xs">Download on the</div>
                    <div className="text-sm font-bold">App Store</div>
                  </div>
                </button>
                <button className="flex items-center space-x-3 bg-white text-black px-6 py-3 rounded-xl hover:bg-gray-100 transition-colors shadow-lg">
                  <Smartphone className="w-6 h-6" />
                  <div className="text-left">
                    <div className="text-xs text-gray-500">Get it on</div>
                    <div className="text-sm font-bold">Google Play</div>
                  </div>
                </button>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:w-1/2 relative flex justify-center"
            >
              <div className="w-64 h-[500px] bg-gray-900 rounded-[3rem] border-8 border-gray-800 shadow-2xl relative overflow-hidden flex items-center justify-center">
                <div className="absolute top-0 w-32 h-6 bg-gray-800 rounded-b-3xl z-10"></div>
                <div className="w-full h-full bg-gradient-to-br from-blue-50 to-white flex flex-col p-6 pt-12">
                   <div className="flex items-center space-x-2 mb-6">
                     <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white"><Activity className="w-6 h-6"/></div>
                     <span className="font-bold text-gray-900">MediConnect AI</span>
                   </div>
                   <div className="space-y-4 flex-1">
                     <div className="h-24 bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
                       <div className="w-1/2 h-4 bg-gray-200 rounded mb-2"></div>
                       <div className="w-3/4 h-3 bg-gray-100 rounded"></div>
                     </div>
                     <div className="h-24 bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
                       <div className="w-1/2 h-4 bg-gray-200 rounded mb-2"></div>
                       <div className="w-3/4 h-3 bg-gray-100 rounded"></div>
                     </div>
                   </div>
                   <div className="h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg mt-auto">Book Now</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gray-50/50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">Everything you need to know about MediConnect AI.</p>
          </div>

          <div className="space-y-4">
            {[
              { q: 'Is MediConnect AI free to use?', a: 'Yes! Signing up and using the AI matching tool is completely free for patients. You only pay the consultation fee charged by the doctor.' },
              { q: 'Are the doctors verified?', a: 'Absolutely. We ensure all doctors on our platform are PMDC certified and have valid credentials before they can list their practice.' },
              { q: 'Can I book an online consultation?', a: 'Yes, many of our specialists offer both Physical and Online (video) consultations. You can filter by consultation type when searching.' },
              { q: 'How does the AI matching work?', a: 'Our AI analyzes your described symptoms and uses medical knowledge bases to instantly suggest the correct specialization and match you with available doctors.' }
            ].map((faq, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
                  <ChevronRight className="w-5 h-5 text-blue-500 flex-shrink-0" />
                  {faq.q}
                </h3>
                <p className="text-gray-600 pl-7">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating Home Chatbot */}
      <HomeChatbot />
    </div>
  );
}
