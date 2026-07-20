import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Phone } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { siteContent } from '@/content/site';

const PHONE = siteContent.contact.whatsappNumber;
const PRIMARY_PHONE_LABEL = siteContent.contact.phones[0]?.label ?? '';

const quickReplies = [
  'I want a website',
  'Tell me about digital marketing',
  'I need a quotation',
];

const WhatsAppChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: '👋 Hi there! I\'m Uni, your Uniitic assistant. How can I help you today?' },
  ]);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen, isSending]);

  const send = async (text) => {
    const trimmed = (text ?? '').trim();
    if (!trimmed || isSending) return;

    const nextMessages = [...messages, { role: 'user', content: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setIsSending(true);

    try {
      const payload = nextMessages
        .filter((m) => m.role === 'user' || m.role === 'assistant')
        .slice(-12)
        .map((m) => ({ role: m.role, content: m.content }));

      const { data, error } = await supabase.functions.invoke('site-chat', {
        body: { messages: payload },
      });

      const reply =
        (!error && data?.reply) ||
        `Sorry, I'm having trouble right now. Please call us at ${PRIMARY_PHONE_LABEL}.`;

      setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: `Sorry, I'm having trouble right now. Please call us at ${PRIMARY_PHONE_LABEL}.` },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    send(input);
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
            className="mb-4 w-[340px] max-w-[calc(100vw-3rem)] rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-background"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#25D366]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm leading-tight">Uniitic Technolabs</p>
                  <p className="text-white/80 text-xs">We typically reply instantly</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} aria-label="Close chat" className="text-white/90 hover:text-white">
                <X size={18} />
              </button>
            </div>

            {/* Conversation */}
            <div ref={scrollRef} className="px-4 py-4 space-y-3 h-[320px] overflow-y-auto">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={
                      m.role === 'user'
                        ? 'max-w-[80%] rounded-2xl rounded-br-none px-3 py-2 text-sm bg-[#25D366] text-white whitespace-pre-wrap'
                        : 'max-w-[80%] rounded-2xl rounded-tl-none px-3 py-2 text-sm bg-white/5 text-white/85 whitespace-pre-wrap'
                    }
                  >
                    {m.content}
                  </div>
                </div>
              ))}

              {isSending && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-tl-none px-3 py-2 bg-white/5">
                    <span className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-white/50 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </span>
                  </div>
                </div>
              )}

              {messages.length <= 1 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {quickReplies.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="text-xs px-3 py-1.5 rounded-full border border-accent/40 text-accent hover:bg-accent/10 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2 p-3 border-t border-white/10">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-accent/40"
              />
              <button
                type="submit"
                disabled={isSending || !input.trim()}
                aria-label="Send message"
                className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center text-white hover:bg-[#1eb955] transition-colors disabled:opacity-50"
              >
                <Send size={16} />
              </button>
            </form>

            {/* Call fallback */}
            <a
              href={`tel:+${PHONE}`}
              className="flex items-center justify-center gap-2 py-2.5 text-xs text-white/60 hover:text-white border-t border-white/10 transition-colors"
            >
              <Phone size={13} /> Prefer to talk? Call {PRIMARY_PHONE_LABEL}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen((o) => !o)}
        aria-label="Open chat"
        className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-lg hover:bg-[#1eb955] hover:scale-105 transition-all"
      >
        {isOpen ? <X size={26} /> : <MessageCircle size={28} />}
      </button>
    </div>
  );
};

export default WhatsAppChat;
