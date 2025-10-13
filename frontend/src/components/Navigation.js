import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Home, 
  Mic, 
  Users, 
  Heart, 
  Send, 
  Library,
  Settings,
  Search
} from "lucide-react";

const Navigation = () => {
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);

  const navItems = [
    { path: "/", icon: Home, label: "Home", gradient: "from-cyan-400 to-blue-500" },
    { path: "/dj", icon: Mic, label: "Talk to Auri", gradient: "from-purple-400 to-pink-500" },
    { path: "/personalities", icon: Heart, label: "DJ Personalities", gradient: "from-pink-400 to-red-500" },
    { path: "/vibe-rooms", icon: Users, label: "GeoSound Map", gradient: "from-green-400 to-cyan-500" },
    { path: "/send-vibe", icon: Send, label: "Sound Postcard", gradient: "from-yellow-400 to-orange-500" },
    { path: "/library", icon: Library, label: "Mood Graph", gradient: "from-indigo-400 to-purple-500" },
  ];

  return (
    <motion.nav 
      className={`premium-nav ${isExpanded ? 'expanded' : ''}`}
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Logo Section */}
      <div className="nav-header">
        <motion.div 
          className="logo-container"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="unique-logo">
            <div className="ai-brain">
              <div className="neural-node node-1"></div>
              <div className="neural-node node-2"></div>
              <div className="neural-node node-3"></div>
              <div className="connection-line line-1"></div>
              <div className="connection-line line-2"></div>
              <div className="connection-line line-3"></div>
            </div>
            <div className="sound-wave">
              <div className="wave-bar bar-1"></div>
              <div className="wave-bar bar-2"></div>
              <div className="wave-bar bar-3"></div>
              <div className="wave-bar bar-4"></div>
            </div>
            <div className="logo-glow-effect"></div>
          </div>
          <span className="logo-text">Aureya</span>
        </motion.div>
      </div>

      {/* Search Bar */}
      <div className="nav-search">
        <div className="search-container">
          <Search className="search-icon" />
          <input 
            type="text" 
            placeholder="Search moods, places, and sounds..."
            className="search-input"
          />
        </div>
      </div>

      {/* Navigation Items */}
      <div className="nav-items">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link key={item.path} to={item.path} className="nav-link">
              <motion.div
                className={`nav-item ${isActive ? 'active' : ''}`}
                whileHover={{ scale: 1.02, x: 8 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className={`nav-icon-container bg-gradient-to-r ${item.gradient}`}>
                  <Icon className="nav-icon" />
                </div>
                <span className="nav-label">{item.label}</span>
                {isActive && (
                  <motion.div
                    className="active-indicator"
                    layoutId="activeTab"
                    transition={{ type: "spring", stiffness: 400 }}
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </div>

      {/* Bottom Section */}
      <div className="nav-bottom">
        <motion.div 
          className="settings-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Settings className="settings-icon" />
        </motion.div>
        
        <div className="user-profile">
          <div className="profile-avatar">
            <div className="avatar-ring"></div>
          </div>
        </div>
      </div>

      {/* Expand/Collapse Toggle */}
      <motion.button
        className="nav-toggle"
        onClick={() => setIsExpanded(!isExpanded)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <div className={`toggle-lines ${isExpanded ? 'open' : ''}`}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </motion.button>
    </motion.nav>
  );
};

export default Navigation;