import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Code, List, Send, Terminal, Play, Clock, User, Bot, AlertCircle } from 'lucide-react';
import { getChatResponse } from '../services/aiService';

const WorkspacePage = () => {
  const [searchParams] = useSearchParams();
  const videoId = searchParams.get('v') || 'dQw4w9WgXcQ';
  
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'bot', text: "Hello! I'm your AI assistant. I've analyzed this video. You can ask me anything about the concepts mentioned or code snippets shown." }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [apiError, setApiError] = useState(false);
  
  const [isRunning, setIsRunning] = useState(false);
  const [terminalOutput, setTerminalOutput] = useState('');
  const [showTerminal, setShowTerminal] = useState(false);
  const [concepts, setConcepts] = useState([]);
  const [selectedConcept, setSelectedConcept] = useState(null);

  // Check for API key on load
  useEffect(() => {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
      setApiError(true);
    }
  }, []);

  // AI-powered analysis
  useEffect(() => {
    const analyzeVideo = async () => {
      if (apiError) return;
      
      try {
        const result = await import('../services/aiService').then(m => m.getVideoAnalysis(videoId));
        if (result && result.length > 0) {
          setConcepts(result);
        } else {
          // Fallback to mock data if AI fails
          setConcepts([
            { id: 1, title: 'Introduction to React', timestamp: '01:15', code: '// React Component Example\nfunction Welcome() {\n  return <h1>Hello, world!</h1>;\n}' },
            { id: 2, title: 'State & Props', timestamp: '04:30', code: '// State Example\nconst [count, setCount] = useState(0);' },
            { id: 3, title: 'UseEffect Hook', timestamp: '08:45', code: '// Effect Example\nuseEffect(() => {\n  console.log("Effect running");\n}, []);' }
          ]);
        }
      } catch (err) {
        console.error("AI Analysis failed", err);
      }
    };

    analyzeVideo();
  }, [videoId, apiError]);

  const handleSend = async () => {
    if (!chatInput.trim() || isTyping) return;

    const userMsg = { role: 'user', text: chatInput };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setChatInput('');
    setIsTyping(true);

    try {
      const botResponse = await getChatResponse(newMessages);
      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: "I'm having trouble connecting to my brain right now. Please try again later." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleRunCode = () => {
    if (!selectedConcept) return;
    
    setIsRunning(true);
    setShowTerminal(true);
    setTerminalOutput('> Compiling...\n> Running snippet...\n\n');
    
    setTimeout(() => {
      setTerminalOutput(prev => prev + 'Output: Success! Visualized ' + selectedConcept.title + ' logic.\n> Done.');
      setIsRunning(false);
    }, 1500);
  };

  return (
    <div style={{ paddingTop: '100px', paddingLeft: '5%', paddingRight: '5%', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 350px', gap: '24px', minHeight: '100vh', paddingBottom: '40px' }}>
      
      {/* Left Column */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', minWidth: 0 }}>
        
        {/* Video Player */}
        <div style={{ width: '100%', aspectRatio: '16/9', backgroundColor: '#000', borderRadius: '20px', overflow: 'hidden', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-lg)' }}>
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          ></iframe>
        </div>

        {/* Tools Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          
          {/* AI Chat */}
          <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', height: '450px', position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'rgba(255, 62, 62, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)' }}>
                  <MessageSquare size={18} />
                </div>
                <h3 style={{ fontSize: '1rem' }}>AI Assistant</h3>
              </div>
              {apiError && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#ffcc00', fontSize: '0.75rem', fontWeight: 'bold' }}>
                  <AlertCircle size={14} /> API Key Required
                </div>
              )}
            </div>

            <div style={{ flex: 1, overflowY: 'auto', padding: '10px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {messages.map((msg, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  key={i} 
                  style={{ display: 'flex', gap: '10px', alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '85%' }}
                >
                  {msg.role === 'bot' && <Bot size={16} style={{ marginTop: '4px', color: 'var(--accent-primary)', flexShrink: 0 }} />}
                  <div style={{ 
                    padding: '12px 16px', 
                    borderRadius: '16px', 
                    borderTopRightRadius: msg.role === 'user' ? '4px' : '16px',
                    borderTopLeftRadius: msg.role === 'bot' ? '4px' : '16px',
                    backgroundColor: msg.role === 'user' ? 'var(--accent-primary)' : 'rgba(255,255,255,0.07)', 
                    fontSize: '0.85rem',
                    lineHeight: '1.4',
                    color: msg.role === 'user' ? 'white' : 'var(--text-primary)'
                  }}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.8rem', paddingLeft: '26px' }}>
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1 }}>•</motion.div>
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }}>•</motion.div>
                  <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }}>•</motion.div>
                </div>
              )}
            </div>

            <div style={{ position: 'relative', marginTop: '10px' }}>
              <input 
                type="text" 
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={apiError ? "Add API Key to chat..." : "Ask about the video..."}
                disabled={isTyping}
                style={{ width: '100%', padding: '14px 45px 14px 16px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: '12px', fontSize: '0.9rem', outline: 'none' }}
              />
              <button 
                onClick={handleSend}
                disabled={isTyping || !chatInput.trim()}
                style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', color: isTyping ? 'var(--text-muted)' : 'var(--accent-primary)', opacity: chatInput.trim() ? 1 : 0.5 }}
              >
                <Send size={18} />
              </button>
            </div>
          </div>

          {/* Code Preview */}
          <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', height: '450px', position: 'relative' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'rgba(255, 62, 62, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)' }}>
                  <Code size={18} />
                </div>
                <h3 style={{ fontSize: '1rem' }}>Code Preview</h3>
              </div>
              {selectedConcept && (
                <button 
                  onClick={handleRunCode}
                  disabled={isRunning}
                  style={{ 
                    display: 'flex', alignItems: 'center', gap: '6px', 
                    padding: '6px 14px', borderRadius: '8px', 
                    backgroundColor: isRunning ? 'var(--bg-tertiary)' : 'var(--accent-primary)', 
                    color: 'white', fontSize: '0.8rem', fontWeight: '600'
                  }}
                >
                  {isRunning ? <Clock size={14} className="animate-spin" /> : <Play size={14} />}
                  Run
                </button>
              )}
            </div>
            <div style={{ flex: 1, backgroundColor: '#0e0e10', borderRadius: '12px', border: '1px solid var(--border-color)', padding: '16px', fontFamily: '"Fira Code", monospace', fontSize: '0.85rem', overflow: 'auto', position: 'relative' }}>
               {selectedConcept ? (
                 <>
                   <motion.pre initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ margin: 0, color: '#e0e0e0' }}>
                     <code>{selectedConcept.code}</code>
                   </motion.pre>
                   
                   <AnimatePresence>
                     {showTerminal && (
                       <motion.div 
                         initial={{ opacity: 0, y: 50 }}
                         animate={{ opacity: 1, y: 0 }}
                         exit={{ opacity: 0, y: 50 }}
                         style={{ 
                           position: 'absolute', bottom: '12px', left: '12px', right: '12px', 
                           maxHeight: '150px', backgroundColor: '#1a1b1e', border: '1px solid var(--accent-primary)', 
                           borderRadius: '8px', padding: '12px', zIndex: 10, boxShadow: '0 4px 20px rgba(0,0,0,0.5)' 
                         }}
                       >
                         <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '4px' }}>
                           <span style={{ fontSize: '0.7rem', color: 'var(--accent-primary)', fontWeight: 'bold' }}>TERMINAL OUTPUT</span>
                           <button onClick={() => setShowTerminal(false)} style={{ color: 'var(--text-muted)' }}>×</button>
                         </div>
                         <pre style={{ margin: 0, whiteSpace: 'pre-wrap', color: '#00ff00', fontSize: '0.75rem' }}>{terminalOutput}</pre>
                       </motion.div>
                     )}
                   </AnimatePresence>
                 </>
               ) : (
                 <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', opacity: 0.5 }}>
                   <Terminal size={24} style={{ marginBottom: '8px' }} />
                   <p style={{ fontSize: '0.8rem' }}>Select a concept to view code snippet</p>
                 </div>
               )}
            </div>
          </div>

        </div>
      </div>

      {/* Sidebar */}
      <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px', maxHeight: '100vh', position: 'sticky', top: '100px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--accent-primary)', boxShadow: '0 0 10px var(--accent-primary)' }}></div>
          <h3 style={{ fontSize: '1.1rem' }}>Concept Matches</h3>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px', overflowY: 'auto' }}>
           {concepts.length > 0 ? (
             concepts.map((concept) => (
               <motion.div 
                 key={concept.id}
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 onClick={() => setSelectedConcept(concept)}
                 style={{ 
                   display: 'flex', gap: '12px', padding: '16px', borderRadius: '12px', 
                   backgroundColor: selectedConcept?.id === concept.id ? 'rgba(255, 62, 62, 0.1)' : 'rgba(255,255,255,0.02)', 
                   border: `1px solid ${selectedConcept?.id === concept.id ? 'var(--accent-primary)' : 'var(--border-color)'}`,
                   cursor: 'pointer'
                 }}
                 className="hover:scale-102 transition-all"
               >
                 <Clock size={16} style={{ marginTop: '2px', color: 'var(--accent-primary)' }} />
                 <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '4px' }}>{concept.title}</p>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{concept.timestamp}</p>
                 </div>
               </motion.div>
             ))
           ) : (
             <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', gap: '12px', opacity: 0.5 }}>
                <List size={32} />
                <p style={{ fontSize: '0.9rem' }}>Analyzing video content...</p>
             </div>
           )}
        </div>
      </div>

    </div>
  );
};

export default WorkspacePage;


