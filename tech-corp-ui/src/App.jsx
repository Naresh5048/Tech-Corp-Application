import React, { useState, useEffect, useRef } from 'react';
import { 
  Box, 
  Container, 
  Paper, 
  TextField, 
  IconButton, 
  Typography, 
  Avatar, 
  CircularProgress,
  Fade,
  Grow
} from '@mui/material';
import { Send, SmartToy, Person } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8005';

function App() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hello! I am your TECH-CORP assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const response = await axios.post(`${API_BASE_URL}/chat`, {
        message: userMessage,
        session_id: sessionId
      });

      setMessages(prev => [...prev, { role: 'assistant', content: response.data.answer }]);
      if (!sessionId) setSessionId(response.data.session_id);
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Sorry, I encountered an error. Please make sure the backend server is running.' 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ height: '90vh', display: 'flex', flexDirection: 'column', py: 4 }}>
      <Paper 
        elevation={0}
        sx={{ 
          flexGrow: 1, 
          display: 'flex', 
          flexDirection: 'column',
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(20px)',
          borderRadius: '24px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          overflow: 'hidden',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        }}
      >
        {/* Header */}
        <Box sx={{ 
          p: 3, 
          background: 'rgba(255, 255, 255, 0.03)', 
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: 2
        }}>
          <Avatar sx={{ bgcolor: '#6366f1', width: 48, height: 48 }}>
            <SmartToy />
          </Avatar>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#f8fafc' }}>
              TECH-CORP AI
            </Typography>
            <Typography variant="caption" sx={{ color: '#94a3b8' }}>
              Corporate Assistant Agent
            </Typography>
          </Box>
        </Box>

        {/* Messages area */}
        <Box sx={{ 
          flexGrow: 1, 
          overflowY: 'auto', 
          p: 3,
          display: 'flex',
          flexDirection: 'column',
          gap: 2
        }}>
          <AnimatePresence>
            {messages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.3 }}
                style={{
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '80%'
                }}
              >
                <Box sx={{ 
                  display: 'flex', 
                  flexDirection: msg.role === 'user' ? 'row-reverse' : 'row',
                  gap: 1.5,
                  alignItems: 'flex-end'
                }}>
                  <Avatar sx={{ 
                    width: 32, 
                    height: 32, 
                    bgcolor: msg.role === 'user' ? '#818cf8' : '#4f46e5',
                    fontSize: '0.875rem'
                  }}>
                    {msg.role === 'user' ? <Person sx={{ fontSize: 18 }} /> : <SmartToy sx={{ fontSize: 18 }} />}
                  </Avatar>
                  <Paper sx={{ 
                    p: 2, 
                    borderRadius: msg.role === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                    bgcolor: msg.role === 'user' ? '#4f46e5' : 'rgba(255, 255, 255, 0.08)',
                    color: '#f8fafc',
                    boxShadow: 'none',
                    border: msg.role === 'user' ? 'none' : '1px solid rgba(255, 255, 255, 0.1)'
                  }}>
                    <Typography variant="body1">
                      {msg.content}
                    </Typography>
                  </Paper>
                </Box>
              </motion.div>
            ))}
          </AnimatePresence>
          {loading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ alignSelf: 'flex-start' }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 2 }}>
                <CircularProgress size={20} sx={{ color: '#818cf8' }} />
                <Typography variant="caption" sx={{ color: '#94a3b8' }}>
                  Agent is thinking...
                </Typography>
              </Box>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </Box>

        {/* Input area */}
        <Box 
          component="form" 
          onSubmit={handleSend}
          sx={{ 
            p: 3, 
            background: 'rgba(255, 255, 255, 0.03)', 
            borderTop: '1px solid rgba(255, 255, 255, 0.1)' 
          }}
        >
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              fullWidth
              placeholder="Type your question about TECH-CORP..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              variant="outlined"
              autoComplete="off"
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '16px',
                  color: '#f8fafc',
                  '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.1)' },
                  '&:hover fieldset': { borderColor: 'rgba(255, 255, 255, 0.2)' },
                  '&.Mui-focused fieldset': { borderColor: '#818cf8' },
                }
              }}
            />
            <IconButton 
              type="submit" 
              disabled={loading || !input.trim()}
              sx={{ 
                bgcolor: '#4f46e5', 
                color: '#fff',
                width: 56,
                height: 56,
                '&:hover': { bgcolor: '#4338ca', transform: 'scale(1.05)' },
                '&:active': { transform: 'scale(0.95)' },
                transition: 'all 0.2s',
                '&.Mui-disabled': { bgcolor: 'rgba(255, 255, 255, 0.1)', color: 'rgba(255, 255, 255, 0.3)' }
              }}
            >
              <Send />
            </IconButton>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}

export default App;
