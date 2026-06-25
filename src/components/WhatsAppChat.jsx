
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';

const PHONE = '919998009105';

const quickReplies = [
  'I want a website',
  'Tell me about digital marketing',
  'I need a quotation',
];

const WhatsAppChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');

  const sendToWhatsApp = (text) => {
    const body = encodeURIComponent(text || 'Hi! I would like to know more about your services.');
    window.open(`https://wa.me/${PHONE}?text=${body}`, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendToWhatsApp(message);
    setMessage('');
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-4 w-[320px] max-w-[calc(100vw-3rem)] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-background"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#25D366]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm leading-tight">Uniitic Technolabs</p>
                  <p className="text-white/80 text-xs">Typically replies instantly</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} aria-label="Close chat" className="text-white/90 hover:text-white">
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3">
              <div className="bg-white/5 rounded-xl rounded-tl-none px-3 py-2 text-sm text-white/80">
                👋 Hi there! How can we help you today?
              </div>
              <div className="flex flex-wrap gap-2">
                {quickReplies.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendToWhatsApp(q)}
                    className="text-xs px-3 py-1.5 rounded-full border border-accent/40 text-accent hover:bg-accent/10 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2 p-3 border-t border-white/10">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-accent/40"
              />
              <button
                type="submit"
                aria-label="Send on WhatsApp"
                className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center text-white hover:bg-[#1eb955] transition-colors"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen((o) => !o)}
        aria-label="Chat on WhatsApp"
        className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-lg hover:bg-[#1eb955] hover:scale-105 transition-all"
      >
        {isOpen ? <X size={26} /> : <MessageCircle size={28} />}
      </button>
    </div>
  );
};

export default WhatsAppChat;
