import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, MessageCircle, Headphones } from "lucide-react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PersonalitySelection = () => {
  const [personalities, setPersonalities] = useState({});
  const [selectedDJ, setSelectedDJ] = useState(null);
  const [audioLevel, setAudioLevel] = useState(0);

  useEffect(() => {
    fetchPersonalities();
    
    // Audio reactive animation
    const interval = setInterval(() => {
      setAudioLevel(Math.random() * 100);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const fetchPersonalities = async () => {
    try {
      const response = await axios.get(`${API}/dj/personalities`);
      setPersonalities(response.data.personalities);
    } catch (error) {
      console.error("Error fetching personalities:", error);
    }
  };

  const djProfiles = {
    vibe: {
      emoji: "🎧",
      color: "from-purple-500 to-pink-500",
      description: "Aureya's hype persona who knows how to get the crowd moving. Loves drops, beats, and pure energy.",
      specialties: ["EDM", "Hip-Hop", "Party Anthems", "High Energy"],
      catchphrase: "Let's turn this up and feel the bass! 🔥",
      background: "dj-vibe-bg"
    },
    whisper: {
      emoji: "🌙",
      color: "from-blue-500 to-cyan-500",
      description: "Auri's late-night philosopher who creates atmospheric soundscapes. Perfect for study sessions and midnight vibes.",
      specialties: ["Lo-Fi", "Ambient", "Jazz", "Chill Hip-Hop"],
      catchphrase: "Let the night embrace your soul with gentle melodies...",
      background: "dj-whisper-bg"
    },
    retro: {
      emoji: "📻",
      color: "from-orange-500 to-red-500",
      description: "Auri's classic radio host with decades of music knowledge. Stories, nostalgia, and timeless tracks.",
      specialties: ["Classic Rock", "Oldies", "Funk", "Disco"],
      catchphrase: "Now here's a track that takes me back...",
      background: "dj-retro-bg"
    }
  };

  return (
    <div className="personality-selection">
      {/* Header */}
      <div className="page-header">
        <motion.div
          className="header-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="page-title">Meet Your AI DJs</h1>
          <p className="page-subtitle">
            Each DJ has their own personality, music taste, and conversational style. 
            Choose your vibe and start the conversation!
          </p>
        </motion.div>
      </div>

      {/* DJ Cards Grid */}
      <div className="dj-grid">
        {Object.keys(personalities).map((key, index) => {
          const personality = personalities[key];
          const profile = djProfiles[key];
          
          return (
            <motion.div
              key={key}
              className={`dj-card ${profile.background} ${selectedDJ === key ? 'selected' : ''}`}
              initial={{ opacity: 0, y: 60, rotateX: 10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.2,
                type: "spring",
                stiffness: 100
              }}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                rotateX: -5,
                transition: { duration: 0.3 }
              }}
              onClick={() => setSelectedDJ(selectedDJ === key ? null : key)}
            >
              {/* DJ Avatar */}
              <div className="dj-card-avatar">
                <motion.div
                  className="avatar-container"
                  animate={{
                    scale: selectedDJ === key ? [1, 1.1, 1] : 1,
                    rotate: selectedDJ === key ? [0, 5, -5, 0] : 0
                  }}
                  transition={{
                    duration: 2,
                    repeat: selectedDJ === key ? Infinity : 0,
                    repeatType: "reverse"
                  }}
                >
                  <div className={`avatar-core bg-gradient-to-br ${profile.color}`}>
                    <span className="avatar-emoji">{profile.emoji}</span>
                    <div className="avatar-glow"></div>
                  </div>
                  
                  {/* Energy Rings */}
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className={`energy-ring ring-${i + 1}`}
                      animate={{
                        scale: selectedDJ === key ? [1, 1.8, 1] : [1, 1.2, 1],
                        opacity: [0.7, 0, 0.7]
                      }}
                      transition={{
                        duration: 3 + i * 0.5,
                        repeat: Infinity,
                        delay: i * 0.4
                      }}
                    />
                  ))}
                </motion.div>

                {/* Audio Bars */}
                <div className="avatar-visualizer">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="viz-bar"
                      style={{
                        height: `${20 + (audioLevel / (i + 1)) * 1.2}%`,
                        animationDelay: `${i * 0.1}s`
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* DJ Info */}
              <div className="dj-card-content">
                <div className="dj-header">
                  <h2 className="dj-name">{personality?.name}</h2>
                  <p className="dj-style">{personality?.style}</p>
                </div>

                <div className="dj-description">
                  <p>{profile.description}</p>
                </div>

                {/* Specialties */}
                <div className="dj-specialties">
                  <h4>Specialties:</h4>
                  <div className="specialty-tags">
                    {profile.specialties.map((spec, i) => (
                      <span key={i} className="specialty-tag">
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Catchphrase */}
                <div className="dj-catchphrase">
                  <MessageCircle className="quote-icon" />
                  <p>"{profile.catchphrase}"</p>
                </div>

                {/* Action Buttons */}
                <div className="dj-actions">
                  <Link 
                    to={`/dj?personality=${key}`} 
                    className={`action-btn primary bg-gradient-to-r ${profile.color}`}
                  >
                    <Headphones className="btn-icon" />
                    <span>Start Conversation</span>
                  </Link>
                  
                  <button className="action-btn secondary">
                    <Play className="btn-icon" />
                    <span>Sample Voice</span>
                  </button>
                </div>
              </div>

              {/* Selection Indicator */}
              {selectedDJ === key && (
                <motion.div
                  className="selection-indicator"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  ✓
                </motion.div>
              )}

              {/* Floating Particles */}
              <div className="floating-particles">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="particle"
                    animate={{
                      y: [0, -20, 0],
                      opacity: [0.4, 1, 0.4],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      delay: i * 0.5
                    }}
                    style={{
                      left: `${20 + i * 12}%`,
                      top: `${20 + Math.random() * 60}%`
                    }}
                  />
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <motion.div
        className="bottom-cta"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <h3>Ready to start your musical journey?</h3>
        <p>Choose a DJ above or jump straight into the conversation!</p>
        <Link to="/dj" className="cta-button">
          <Headphones className="cta-icon" />
          <span>Enter DJ Mode</span>
        </Link>
      </motion.div>
    </div>
  );
};

export default PersonalitySelection;