import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mic, Play, TrendingUp, Users, Music, Zap } from "lucide-react";

const LandingPage = () => {
  const [audioLevel, setAudioLevel] = useState(0);
  const [currentTrack, setCurrentTrack] = useState(0);

  // Simulate audio reactive animation
  useEffect(() => {
    const interval = setInterval(() => {
      setAudioLevel(Math.random() * 100);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const trendingTracks = [
    { title: "Monsoon Echoes", artist: "Auri in Kerala", listeners: "92k", region: "India" },
    { title: "Lagoon Sunrise", artist: "Auri in Lagos", listeners: "115k", region: "Nigeria" },
    { title: "Skyline Pulse", artist: "Auri in Tokyo", listeners: "134k", region: "Japan" },
    { title: "Aurora Drift", artist: "Auri in Reykjavík", listeners: "68k", region: "Iceland" },
  ];

  const stats = [
    { icon: Users, label: "Mood Matches Today", value: "128,540", gradient: "from-cyan-400 to-blue-500" },
    { icon: Music, label: "GeoSound Regions", value: "142", gradient: "from-purple-400 to-pink-500" },
    { icon: Zap, label: "Conversations with Auri", value: "8.7M", gradient: "from-green-400 to-cyan-500" },
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h1 className="hero-title">
              <span className="title-line">Aureya</span>
              <span className="title-line gradient-text">Your Music. Your Mood. Your World.</span>
            </h1>
            <p className="hero-subtitle">
              Talk to Auri, the AI DJ who listens to your voice, senses your emotion, and spins sounds from any place on Earth.
              Explore cultures through music, craft immersive vibes, and let Aureya learn the rhythm of your life.
            </p>
          </motion.div>

          {/* Main CTA */}
          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <Link to="/dj" className="primary-cta">
              <div className="cta-content">
                <div className="mic-icon-container">
                  <Mic className="mic-icon" />
                  <div className="mic-pulse"></div>
                  <div className="sound-waves">
                    {[...Array(5)].map((_, i) => (
                      <div 
                        key={i}
                        className="wave"
                        style={{
                          height: `${20 + (audioLevel / (i + 1)) * 0.8}%`,
                          animationDelay: `${i * 0.1}s`
                        }}
                      ></div>
                    ))}
                  </div>
                </div>
                <span className="cta-text">Talk to Auri</span>
              </div>
            </Link>
            
            <Link to="/vibe-rooms" className="secondary-cta">
              <Play className="play-icon" />
              <span>Explore GeoSound</span>
            </Link>
          </motion.div>
        </div>

        {/* Hero Visual */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          <div className="dj-avatar-large">
            <div className="avatar-core">
              <div className="core-pulse"></div>
              <div className="energy-ring ring-1"></div>
              <div className="energy-ring ring-2"></div>
              <div className="energy-ring ring-3"></div>
            </div>
            <div className="audio-bars">
              {[...Array(12)].map((_, i) => (
                <div 
                  key={i}
                  className="bar"
                  style={{
                    height: `${30 + (audioLevel / (i + 1)) * 1.2}%`,
                    animationDelay: `${i * 0.05}s`
                  }}
                ></div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                className="stat-card"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <div className={`stat-icon bg-gradient-to-r ${stat.gradient}`}>
                  <Icon />
                </div>
                <div className="stat-content">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Trending Section */}
      <section className="trending-section">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <TrendingUp className="section-icon" />
          <h2 className="section-title">Trending Around the World</h2>
        </motion.div>

        <div className="trending-grid">
          {trendingTracks.map((track, index) => (
            <motion.div
              key={index}
              className="track-card"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              whileHover={{ scale: 1.03, y: -8 }}
            >
              <div className="track-artwork">
                <div className={`artwork-gradient gradient-${index + 1}`}>
                  <Play className="play-overlay" />
                </div>
              </div>
              <div className="track-info">
                <h3 className="track-title">{track.title}</h3>
                <p className="track-artist">{track.artist}</p>
                <div className="track-stats">
                  <Users className="listeners-icon" />
                  <span>{track.listeners} listeners • {track.region}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Preview */}
      <section className="features-section">
        <motion.h2
          className="features-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          The Future of Music is Here
        </motion.h2>

        <div className="features-grid">
          <motion.div
            className="feature-card"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="feature-icon">🎧</div>
            <h3>Emotion-Adaptive Engine</h3>
            <p>Auri hears your tone, detects your energy, and curates evolving playlists in real time.</p>
          </motion.div>

          <motion.div
            className="feature-card"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="feature-icon">🗺️</div>
            <h3>GeoSound Map</h3>
            <p>Travel through music cities, discover local artists, and send sound postcards across the globe.</p>
          </motion.div>

          <motion.div
            className="feature-card"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="feature-icon">🔁</div>
            <h3>Learning DNA</h3>
            <p>Aureya builds your musical DNA, predicting what you need before you ask.</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;