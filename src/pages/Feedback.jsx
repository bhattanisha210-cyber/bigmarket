import { motion } from 'framer-motion';
import { Star, MessageSquare } from 'lucide-react';
import { customerFeedback } from '../data/mockData';

const Feedback = () => {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2>Customer Feedback</h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {customerFeedback.map((feedback, idx) => (
          <motion.div 
            key={feedback.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel"
            style={{ padding: '20px 24px', display: 'flex', gap: 24, alignItems: 'flex-start' }}
          >
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-purple), var(--accent-blue))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, fontWeight: 'bold' }}>
              {feedback.customerName.charAt(0)}
            </div>
            
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <span style={{ fontWeight: 600, fontSize: 16 }}>{feedback.customerName}</span>
                <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{feedback.date}</span>
              </div>
              
              <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < feedback.rating ? '#f59e0b' : 'transparent'} 
                    color={i < feedback.rating ? '#f59e0b' : 'var(--border-color)'} 
                  />
                ))}
              </div>
              
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5, display: 'flex', gap: 12 }}>
                <MessageSquare size={20} style={{ flexShrink: 0, marginTop: 2, color: 'var(--accent-blue)' }} />
                "{feedback.comment}"
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Feedback;
