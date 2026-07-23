import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send } from 'lucide-react';
import { inventoryData, activeOffers } from '../data/mockData';

const AICopilot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: 'Namaste! I am your Bigmart AI assistant. Ask me about products, offers, or stock levels!', isBot: true }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    
    // Add user message
    setMessages(prev => [...prev, { text: input, isBot: false }]);
    const currentInput = input;
    setInput('');
    
    // Simulate AI response based on keywords
    setTimeout(() => {
      let response = "I'm not entirely sure about that. Try asking me about 'offers', 'stock', or specific items like 'rice' or 'milk'.";
      const lowerInput = currentInput.toLowerCase();
      
      if (lowerInput.includes('offer') || lowerInput.includes('discount')) {
        const offerList = activeOffers.map(o => o.title).join(', ');
        response = `Today's offers include: ${offerList}. You can apply these during checkout!`;
      } else if (lowerInput.includes('stock') || lowerInput.includes('shortage')) {
        const shortages = inventoryData.filter(i => i.stock === 0).map(i => i.name).join(', ');
        response = shortages ? `Currently out of stock: ${shortages}.` : "All items are currently well-stocked!";
      } else if (lowerInput.includes('payment') || lowerInput.includes('pay')) {
        response = "We accept Cash, eSewa, Khalti, Fonepay, and Bank Transfers at the billing counter.";
      } else if (lowerInput.includes('rice')) {
        const riceItems = inventoryData.filter(i => i.name.toLowerCase().includes('rice')).map(i => i.name).join(', ');
        response = `We have the following rice items: ${riceItems}. Check the Inventory page for exact stock!`;
      } else if (lowerInput.includes('hello') || lowerInput.includes('namaste')) {
        response = "Namaste! How can I assist you with Bigmart operations today?";
      }
      
      setMessages(prev => [...prev, { text: response, isBot: true }]);
    }, 800);
  };

  return (
    <div className="ai-widget">
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="ai-chat-panel"
          >
            <div className="ai-header">
              <Bot size={24} color="var(--accent-purple)" />
              <div>
                <h3 style={{ fontSize: 16 }}>AI Copilot</h3>
                <span style={{ fontSize: 12, color: 'var(--accent-green)' }}>● Online</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="ai-messages">
              {messages.map((msg, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`ai-message ${msg.isBot ? 'bot' : 'user'}`}
                >
                  {msg.text}
                </motion.div>
              ))}
            </div>
            
            <div className="ai-input-area">
              <input 
                type="text" 
                placeholder="Ask about offers, payments..." 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && handleSend()}
              />
              <button onClick={handleSend}>
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        className="ai-button" 
        onClick={() => setIsOpen(!isOpen)}
        style={{ display: isOpen ? 'none' : 'flex' }}
      >
        <Bot size={28} />
      </button>
    </div>
  );
};

export default AICopilot;
