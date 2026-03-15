import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, Search, Upload, Info, LogIn } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/', icon: <Play size={16} /> },
    { name: 'Upload', path: '#', icon: <Upload size={16} /> },
    { name: 'Process Link', path: '#', icon: <Search size={16} /> },
    { name: 'About', path: '#', icon: <Info size={16} /> },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass py-3' : 'bg-transparent py-5'
      }`}
      style={{
        paddingLeft: '5%',
        paddingRight: '5%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 group">
        <div className="w-8 h-8 bg-accent-gradient rounded-lg flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
          <Play fill="white" size={18} className="ml-0.5" />
        </div>
        <span className="text-xl font-extrabold tracking-tight">
          DevTube <span className="gradient-text">AI</span>
        </span>
      </Link>

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={`text-sm font-medium flex items-center gap-2 hover:text-white transition-colors ${
              location.pathname === link.path ? 'text-white' : 'text-text-secondary'
            }`}
          >
            {link.icon}
            {link.name}
          </Link>
        ))}
      </div>

      {/* Auth Buttons */}
      <div className="flex items-center gap-4">
        <button className="text-sm font-medium text-text-secondary hover:text-white transition-colors">
          Log in
        </button>
        <button className="px-5 py-2 bg-white text-black text-sm font-bold rounded-lg hover:bg-gray-200 transition-all hover:scale-105 active:scale-95">
          Sign up
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
