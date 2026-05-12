import { useState, useEffect, useRef } from 'react';
import { Send, User, Bot, X, Maximize2, Minimize2 } from 'lucide-react';
import { chatWithDoctorAI } from '../utils/ai';
import { getChatHistory, saveChatHistory } from '../utils/localStorage';
import { motion, AnimatePresence } from 'framer-motion';

export default function Chatbot({ doctor, isOpen, onClose }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (doctor) {
      const history = getChatHistory(doctor.id);
      if (history.length === 0) {
        // Initial greeting
        const initialMsg = { role: 'model', content: `Hello! I am the AI assistant for Dr. ${doctor.name}. How can I help you today?` };
        setMessages([initialMsg]);
        saveChatHistory(doctor.id, [initialMsg]);
      } else {
        setMessages(history);
      }
    }
  }, [doctor]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || !doctor) return;

    const userMsg = { role: 'user', content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chatWithDoctorAI(doctor.id, doctor.name, doctor.specialization, doctor.city, newMessages, userMsg.content);
      const aiMsg = { role: 'model', content: response };
      const updatedMessages = [...newMessages, aiMsg];
      setMessages(updatedMessages);
      saveChatHistory(doctor.id, updatedMessages);
    } catch (error) {
      console.error(error);
      const errorMsg = { role: 'model', content: "Sorry, I encountered an error. Please check if the API key is configured properly." };
      setMessages([...newMessages, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen || !doctor) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
        className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-50 transition-all ${isMinimized ? 'h-16' : 'h-[500px] flex flex-col'}`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-4 text-white flex justify-between items-center cursor-pointer" onClick={() => setIsMinimized(!isMinimized)}>
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm leading-tight">Dr. {doctor.name}'s Assistant</h3>
              <p className="text-xs text-blue-100">✨ AI Powered</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button className="hover:bg-white/20 p-1 rounded transition" onClick={(e) => { e.stopPropagation(); setIsMinimized(!isMinimized); }}>
              {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
            </button>
            <button className="hover:bg-white/20 p-1 rounded transition" onClick={(e) => { e.stopPropagation(); onClose(); }}>
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Chat Area */}
        {!isMinimized && (
          <>
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50/50">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex items-end space-x-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                    <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-blue-100' : 'bg-gradient-to-br from-cyan-100 to-blue-100'}`}>
                      {msg.role === 'user' ? <User className="h-3 w-3 text-blue-600" /> : <Bot className="h-3 w-3 text-cyan-600" />}
                    </div>
                    <div className={`p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white border border-gray-100 shadow-sm text-gray-700 rounded-bl-none'}`}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex items-end space-x-2">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center">
                      <Bot className="h-3 w-3 text-cyan-600" />
                    </div>
                    <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-sm rounded-bl-none flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-3 border-t border-gray-100 bg-white">
              <form onSubmit={handleSend} className="flex space-x-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition text-sm"
                />
                <button 
                  type="submit" 
                  disabled={isLoading || !input.trim()}
                  className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 transition"
                >
                  <Send className="h-4 w-4 ml-0.5" />
                </button>
              </form>
              <div className="text-center mt-2">
                <span className="text-[10px] text-gray-400">AI can make mistakes. Do not use for medical emergencies.</span>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
