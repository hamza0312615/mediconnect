import { useState, useEffect, useRef } from 'react';
import { Send, User, Bot, X, Maximize2, Minimize2, MessageSquareText } from 'lucide-react';
import { chatWithHomeAI } from '../utils/ai';
import { getDoctors } from '../utils/localStorage';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';

export default function HomeChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [doctorsList, setDoctorsList] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    setDoctorsList(getDoctors());
  }, []);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{ role: 'model', content: "Hello! I am MediConnect AI. Are you looking for a doctor? Tell me your symptoms, and I'll suggest the right specialist for you." }]);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { role: 'user', content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chatWithHomeAI(newMessages, userMsg.content, doctorsList);
      const aiMsg = { role: 'model', content: response };
      setMessages([...newMessages, aiMsg]);
    } catch (error) {
      console.error(error);
      const errorMsg = { role: 'model', content: "Sorry, I encountered an error. Please check if the API key is configured properly." };
      setMessages([...newMessages, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 p-4 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-full shadow-2xl hover:shadow-cyan-500/30 transition-all z-50 hover:scale-105 group"
        >
          <MessageSquareText className="h-8 w-8" />
          <span className="absolute -top-12 right-0 bg-white text-gray-900 text-sm font-semibold px-4 py-2 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Need Help Finding a Doctor?
          </span>
        </motion.button>
      )}

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className={`fixed bottom-6 right-6 w-full max-w-md bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.3)] border border-gray-100 overflow-hidden z-50 transition-all ${isMinimized ? 'h-16' : 'h-[550px] flex flex-col'}`}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-4 text-white flex justify-between items-center cursor-pointer shadow-sm" onClick={() => setIsMinimized(!isMinimized)}>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                  <Bot className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm leading-tight">MediConnect AI</h3>
                  <p className="text-xs text-blue-100 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span> Online
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="hover:bg-white/20 p-1.5 rounded transition" onClick={(e) => { e.stopPropagation(); setIsMinimized(!isMinimized); }}>
                  {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
                </button>
                <button className="hover:bg-red-500/80 p-1.5 rounded transition" onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}>
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Chat Area */}
            {!isMinimized && (
              <>
                <div className="flex-1 p-4 overflow-y-auto space-y-5 bg-[#F8FAFC]">
                  <div className="text-center text-xs text-gray-400 my-2">Today</div>
                  
                  {messages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`flex items-end space-x-2 max-w-[90%] ${msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.role === 'user' ? 'bg-blue-100' : 'bg-gradient-to-br from-cyan-100 to-blue-100 shadow-sm'}`}>
                          {msg.role === 'user' ? <User className="h-4 w-4 text-blue-600" /> : <Bot className="h-4 w-4 text-cyan-600" />}
                        </div>
                        <div className={`p-4 rounded-2xl text-[15px] leading-relaxed prose prose-sm ${
                          msg.role === 'user' 
                            ? 'bg-blue-600 text-white rounded-br-sm shadow-md' 
                            : 'bg-white border border-gray-100 shadow-md text-gray-800 rounded-bl-sm prose-a:text-blue-600 prose-p:my-1 prose-ul:my-1'
                        }`}>
                          {msg.role === 'model' ? (
                            <ReactMarkdown>{msg.content}</ReactMarkdown>
                          ) : (
                            msg.content
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="flex items-end space-x-2">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-cyan-100 to-blue-100 flex items-center justify-center shadow-sm">
                          <Bot className="h-4 w-4 text-cyan-600" />
                        </div>
                        <div className="p-4 rounded-2xl bg-white border border-gray-100 shadow-md rounded-bl-sm flex space-x-2 items-center h-[52px]">
                          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                          <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white border-t border-gray-100">
                  <form onSubmit={handleSend} className="flex space-x-3 items-center">
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="E.g., I have a headache..."
                        className="w-full pl-4 pr-10 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 focus:bg-white transition text-sm shadow-sm"
                      />
                    </div>
                    <button 
                      type="submit" 
                      disabled={isLoading || !input.trim()}
                      className="p-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-xl shadow-md hover:shadow-lg disabled:opacity-50 transition transform hover:-translate-y-0.5 disabled:hover:translate-y-0"
                    >
                      <Send className="h-5 w-5 ml-0.5" />
                    </button>
                  </form>
                  <div className="text-center mt-3">
                    <span className="text-[11px] text-gray-400">AI can make mistakes. Consult a verified doctor.</span>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
