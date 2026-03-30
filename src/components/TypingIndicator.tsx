import { motion } from 'framer-motion';

export default function TypingIndicator() {
  return (
    <div className="message-row">
      <div className="avatar">
        <span className="avatar-letter">N</span>
      </div>
      <div className="typing-dots">
        {[0, 1, 2].map(i => (
          <motion.span
            key={i}
            className="typing-dot"
            animate={{ y: [0, -6, 0], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
          />
        ))}
      </div>
    </div>
  );
}
