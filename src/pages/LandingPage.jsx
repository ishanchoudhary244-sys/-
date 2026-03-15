import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Link as LinkIcon, ArrowRight, Search, Sparkles } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');
  
  const popularSearches = [
    "Binary Search Tree", "React Context API", "Docker Compose", "Time Complexity"
  ];

  const extractVideoId = (input) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = input.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const handleProcess = () => {
    const videoId = extractVideoId(url);
    if (videoId) {
      navigate(`/workspace?v=${videoId}`);
    } else if (url.trim() !== '') {
      // Fallback for non-youtube links or just words
      navigate(`/workspace?q=${encodeURIComponent(url)}`);
    } else {
      alert('Please enter a valid video link or search term.');
    }
  };

  const handlePopularSearch = (tag) => {
    setUrl(tag);
    navigate(`/workspace?q=${encodeURIComponent(tag)}`);
  };

  return (
    <div className="landing-container" style={{ paddingTop: '120px', paddingBottom: '80px', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', paddingLeft: '20px', paddingRight: '20px' }}>
      
      {/* AI Badge */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent-primary/20 bg-accent-primary/5 text-accent-primary text-xs font-bold mb-8"
        style={{ border: '1px solid rgba(255, 62, 62, 0.2)', backgroundColor: 'rgba(255, 62, 62, 0.05)', color: 'var(--accent-primary)', fontSize: '0.75rem', fontWeight: 'bold', padding: '6px 16px', borderRadius: '99px', marginBottom: '32px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
      >
        <Sparkles size={14} />
        <span>AI-Powered Video Analysis</span>
      </motion.div>

      {/* Hero Title */}
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', maxWidth: '900px', lineHeight: '1.1', marginBottom: '24px' }}
      >
        Search Programming <br />
        Knowledge <span className="gradient-text">Inside Videos</span>
      </motion.h1>

      {/* Main Input Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        style={{ width: '100%', maxWidth: '650px', display: 'flex', gap: '12px', marginBottom: '40px' }}
      >
        <div style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center' }}>
          <LinkIcon style={{ position: 'absolute', left: '16px', color: 'var(--text-muted)' }} size={20} />
          <input 
            type="text" 
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleProcess()}
            placeholder="Paste tutorial link (YouTube, etc.)..."
            style={{ width: '100%', padding: '18px 18px 18px 48px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '14px', fontSize: '1rem' }}
          />
        </div>
        <button 
          onClick={handleProcess}
          style={{ padding: '0 32px', backgroundColor: 'var(--accent-primary)', color: 'white', border: 'none', borderRadius: '14px', fontWeight: 'bold', fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}
          className="hover:scale-105 active:scale-95"
        >
          Process <ArrowRight size={18} />
        </button>
      </motion.div>

      {/* Divider */}
      <div style={{ width: '100%', maxWidth: '650px', position: 'relative', margin: '20px 0 40px' }}>
        <div style={{ height: '1px', backgroundColor: 'var(--border-color)', width: '100%' }}></div>
        <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', backgroundColor: 'var(--bg-primary)', padding: '0 12px', color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.05em' }}>
          OR SEARCH EXISTING
        </span>
      </div>

      {/* Secondary Search */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        style={{ width: '100%', maxWidth: '650px', position: 'relative', display: 'flex', alignItems: 'center', marginBottom: '32px' }}
      >
        <Search style={{ position: 'absolute', left: '16px', color: 'var(--text-muted)' }} size={18} />
        <input 
          type="text" 
          placeholder="Search for concepts inside the video..."
          style={{ width: '100%', padding: '14px 14px 14px 48px', backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', borderRadius: '10px', fontSize: '0.9rem' }}
        />
      </motion.div>

      {/* Popular Tags */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}
      >
        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginRight: '5px', marginTop: '6px' }}>Popular searches:</span>
        {popularSearches.map((tag) => (
          <button 
            key={tag}
            onClick={() => handlePopularSearch(tag)}
            style={{ padding: '6px 16px', border: '1px solid var(--border-color)', borderRadius: '99px', fontSize: '0.8rem', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-secondary)' }}
            className="hover:border-accent-primary/40 hover:text-white transition-all"
          >
            "{tag}"
          </button>
        ))}
      </motion.div>

    </div>
  );
};

export default LandingPage;

