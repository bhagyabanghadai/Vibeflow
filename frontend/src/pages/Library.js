import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Clock, Heart, Play, TrendingUp, Calendar, Music } from "lucide-react";

const Library = () => {
  const [activeTab, setActiveTab] = useState("history");
  const [musicHistory, setMusicHistory] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [dailyRecap, setDailyRecap] = useState(null);

  useEffect(() => {
    // Mock data - in real app, fetch from API
    setMusicHistory([
      {
        id: 1,
        title: "Electric Dreams",
        artist: "Neon Pulse",
        playedAt: "2 hours ago",
        dj: "DJ Vibe",
        mood: "Energy",
        duration: "3:45"
      },
      {
        id: 2,
        title: "Moonlight Sonata (Lo-Fi)",
        artist: "ChillHop Collective",
        playedAt: "4 hours ago",
        dj: "DJ Whisper",
        mood: "Chill",
        duration: "4:12"
      },
      {
        id: 3,
        title: "Bohemian Rhapsody",
        artist: "Queen",
        playedAt: "1 day ago",
        dj: "DJ Retro",
        mood: "Classic",
        duration: "5:55"
      }
    ]);

    setFavorites([
      {
        id: 1,
        title: "Midnight City",
        artist: "M83",
        addedAt: "3 days ago",
        dj: "DJ Whisper",
        playCount: 12
      },
      {
        id: 2,
        title: "One More Time",
        artist: "Daft Punk",
        addedAt: "1 week ago",
        dj: "DJ Vibe",
        playCount: 8
      }
    ]);

    setDailyRecap({
      date: "Today",
      totalSongs: 15,
      totalTime: "2h 34m",
      topGenre: "Lo-Fi Hip Hop",
      topDJ: "DJ Whisper",
      mood: "Chill & Focused",
      summary: "You had a productive day with chill vibes. Your taste leaned towards atmospheric tracks perfect for focus work."
    });
  }, []);

  const tabs = [
    { id: "history", label: "History", icon: Clock },
    { id: "favorites", label: "Favorites", icon: Heart },
    { id: "recap", label: "Daily Recap", icon: Calendar }
  ];

  return (
    <div className="library">
      {/* Header */}
      <div className="page-header">
        <motion.div
          className="header-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="page-title">Your Music Library</h1>
          <p className="page-subtitle">
            Your personal collection of conversations, discoveries, and musical memories 
            curated by your AI DJs.
          </p>
        </motion.div>
      </div>

      {/* Tab Navigation */}
      <div className="tab-navigation">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <motion.button
              key={tab.id}
              className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Icon className="tab-icon" />
              <span>{tab.label}</span>
              {activeTab === tab.id && (
                <motion.div
                  className="tab-indicator"
                  layoutId="activeTab"
                  transition={{ type: "spring", stiffness: 400 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="library-content">
        
        {/* History Tab */}
        {activeTab === "history" && (
          <motion.div
            className="history-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-header">
              <h3>Recently Played</h3>
              <p>Tracks discovered through your AI DJ conversations</p>
            </div>

            <div className="history-list">
              {musicHistory.map((track, index) => (
                <motion.div
                  key={track.id}
                  className="history-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.01, x: 10 }}
                >
                  <div className="track-artwork">
                    <div className="artwork-bg">
                      <Music className="artwork-icon" />
                    </div>
                    <motion.button
                      className="play-overlay"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Play className="play-icon" />
                    </motion.button>
                  </div>

                  <div className="track-info">
                    <h4 className="track-title">{track.title}</h4>
                    <p className="track-artist">{track.artist}</p>
                    <div className="track-meta">
                      <span className="dj-tag">with {track.dj}</span>
                      <span className="mood-tag">{track.mood}</span>
                      <span className="time-tag">{track.playedAt}</span>
                    </div>
                  </div>

                  <div className="track-actions">
                    <span className="duration">{track.duration}</span>
                    <motion.button
                      className="favorite-btn"
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.8 }}
                    >
                      <Heart className="heart-icon" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Favorites Tab */}
        {activeTab === "favorites" && (
          <motion.div
            className="favorites-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-header">
              <h3>Your Favorites</h3>
              <p>Songs you've loved and saved from your DJ sessions</p>
            </div>

            <div className="favorites-grid">
              {favorites.map((track, index) => (
                <motion.div
                  key={track.id}
                  className="favorite-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <div className="favorite-artwork">
                    <div className="artwork-gradient">
                      <Music className="artwork-icon" />
                    </div>
                    <div className="play-count">
                      <TrendingUp className="trend-icon" />
                      <span>{track.playCount} plays</span>
                    </div>
                  </div>

                  <div className="favorite-info">
                    <h4>{track.title}</h4>
                    <p>{track.artist}</p>
                    <div className="favorite-meta">
                      <span>Added {track.addedAt}</span>
                      <span>via {track.dj}</span>
                    </div>
                  </div>

                  <motion.button
                    className="play-favorite-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Play className="play-icon" />
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Daily Recap Tab */}
        {activeTab === "recap" && (
          <motion.div
            className="recap-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="section-header">
              <h3>Daily Musical Journey</h3>
              <p>Your personalized recap by your AI DJs</p>
            </div>

            {dailyRecap && (
              <div className="recap-card">
                <div className="recap-bg">
                  <div className="recap-overlay"></div>
                </div>

                <div className="recap-content">
                  <div className="recap-header">
                    <h4>{dailyRecap.date}</h4>
                    <div className="recap-mood">
                      <span className="mood-indicator"></span>
                      <span>{dailyRecap.mood}</span>
                    </div>
                  </div>

                  <div className="recap-stats">
                    <div className="stat">
                      <div className="stat-number">{dailyRecap.totalSongs}</div>
                      <div className="stat-label">Songs Played</div>
                    </div>
                    <div className="stat">
                      <div className="stat-number">{dailyRecap.totalTime}</div>
                      <div className="stat-label">Listening Time</div>
                    </div>
                    <div className="stat">
                      <div className="stat-number">{dailyRecap.topGenre}</div>
                      <div className="stat-label">Top Genre</div>
                    </div>
                    <div className="stat">
                      <div className="stat-number">{dailyRecap.topDJ}</div>
                      <div className="stat-label">Your Go-To DJ</div>
                    </div>
                  </div>

                  <div className="recap-summary">
                    <h5>DJ's Note</h5>
                    <p>"{dailyRecap.summary}"</p>
                    <div className="dj-signature">- Your AI DJ Team</div>
                  </div>

                  <motion.button
                    className="share-recap-btn"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Share Your Day
                  </motion.button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Library;