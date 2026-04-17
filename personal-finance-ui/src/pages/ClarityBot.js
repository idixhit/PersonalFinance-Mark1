import React, { useState, useRef, useEffect } from 'react';
import { askClarityBot } from '../services/api';
import { useNavigate } from 'react-router-dom';

const ClarityBot = () => {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! I am ClarityBot 🤖 Ask me anything about your finances!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { from: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);
    try {
      const res = await askClarityBot(userMsg);
      setMessages(prev => [...prev, { from: 'bot', text: res.data.response }]);
    } catch (err) {
      setMessages(prev => [...prev, { from: 'bot', text: 'Sorry, something went wrong!' }]);
    } finally { setLoading(false); }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/dashboard')} style={styles.backBtn}>← Back</button>
      <div style={styles.chatBox}>
        <div style={styles.header}>
          <h2 style={styles.title}>🤖 ClarityBot</h2>
          <p style={styles.subtitle}>Your AI Finance Assistant</p>
        </div>
        <div style={styles.messages}>
          {messages.map((msg, i) => (
            <div key={i} style={{
              ...styles.message,
              alignSelf: msg.from === 'user' ? 'flex-end' : 'flex-start',
              background: msg.from === 'user'
                ? 'linear-gradient(135deg, #667eea, #764ba2)'
                : '#f0f2f5',
              color: msg.from === 'user' ? '#fff' : '#1a1a2e',
            }}>
              {msg.text}
            </div>
          ))}
          {loading && (
            <div style={{ ...styles.message, alignSelf: 'flex-start', background: '#f0f2f5' }}>
              Thinking...
            </div>
          )}
          <div ref={bottomRef} />
        </div>
        <div style={styles.inputRow}>
          <input
            style={styles.input}
            placeholder="Ask about your finances..."
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
          />
          <button style={styles.sendBtn} onClick={handleSend} disabled={loading}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '32px', maxWidth: '700px', margin: '0 auto' },
  backBtn: {
    background: 'none', border: 'none', cursor: 'pointer',
    color: '#667eea', fontSize: '14px', marginBottom: '16px',
  },
  chatBox: {
    background: '#fff', borderRadius: '16px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)', overflow: 'hidden',
  },
  header: {
    background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
    padding: '24px', textAlign: 'center',
  },
  title: { color: '#fff', margin: 0 },
  subtitle: { color: '#aaa', margin: '4px 0 0', fontSize: '13px' },
  messages: {
    display: 'flex', flexDirection: 'column', gap: '12px',
    padding: '24px', minHeight: '400px', maxHeight: '400px', overflowY: 'auto',
  },
  message: {
    padding: '12px 16px', borderRadius: '16px',
    maxWidth: '75%', fontSize: '14px', lineHeight: '1.5',
  },
  inputRow: {
    display: 'flex', gap: '8px', padding: '16px',
    borderTop: '1px solid #f0f0f0',
  },
  input: {
    flex: 1, padding: '10px 14px', borderRadius: '24px',
    border: '1px solid #ddd', fontSize: '14px', outline: 'none',
  },
  sendBtn: {
    padding: '10px 20px', background: 'linear-gradient(135deg, #667eea, #764ba2)',
    color: '#fff', border: 'none', borderRadius: '24px', cursor: 'pointer',
  },
};

export default ClarityBot;