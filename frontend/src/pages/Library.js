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
        title: "Lagoon Sunrise",
        artist: "Afrobeats Collective",
        playedAt: "2 hours ago",
        dj: "Auri • Lagos",
        mood: "Vibrant",
        duration: "3:45"
      },
      {
        id: 2,
        title: "Kerala Monsoon Echoes",
        artist: "Malabar Ensemble",
        playedAt: "4 hours ago",
        dj: "Auri • Kerala",
        mood: "Calm",
        duration: "4:12"
      },
      {
        id: 3,
        title: "Tokyo Skyline Drift",
        artist: "Shibuya Frequencies",
        playedAt: "1 day ago",
        dj: "Auri • Tokyo",
        mood: "Focus",
        duration: "5:55"
      }
    ]);

    setFavorites([
      {
        id: 1,
        title: "Aurora Drift",
        artist: "Polar Echo",
        addedAt: "3 days ago",
        dj: "Auri • Reykjavík",
        playCount: 12
      },
      {
        id: 2,
        title: "Lagos Night Pulse",
        artist: "Afrobeats Collective",
        addedAt: "1 week ago",
        dj: "Auri • Lagos",
        playCount: 8
      }
    ]);

    setDailyRecap({
      date: "Today",
      totalSongs: 15,
      totalTime: "2h 34m",
      topGenre: "Global Chill",
      topDJ: "Auri",
      mood: "Calm & Focused",
      summary: "Your soundtrack moved smoothly across continents. Auri balanced ambient mornings with energizing Afro-fusion afternoons."
    });
  }, []);

  const moodInsights = [
    {
      id: 1,
      title: "Energy Curve",
      value: "Balanced",
      description: "Your day flowed from calm mornings to upbeat afternoons with a gentle evening wind-down.",
      gradient: "from-purple-500 to-indigo-500"
    },
    {
      id: 2,
      title: "Top Emotion",
      value: "Focused",
      description: "Auri kept you in the zone with atmospheric electronic and lo-fi instrumentals.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      id: 3,
      title: "Global Journey",
      value: "4 Regions",
      description: "You explored soundscapes from Tokyo, Lagos, São Paulo, and Reykjavík via the GeoSound map.",
      gradient: "from-emerald-500 to-teal-500"
    }
  ];

  const tabs = [
    { id: "history", label: "Journey", icon: Clock },
    { id: "favorites", label: "Saved", icon: Heart },
    { id: "recap", label: "Daily Pulse", icon: Calendar }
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
          <h1 className="page-title">Your Mood Graph</h1>
          <p className="page-subtitle">
            Track how Aureya adapts to your energy, emotions, and discoveries across every conversation.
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

        <motion.div
          className="insights-grid"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {moodInsights.map((insight) => (
            <div key={insight.id} className="insight-card">
              <div className={`insight-badge bg-gradient-to-r ${insight.gradient}`}>
                <span className="insight-value">{insight.value}</span>
              </div>
              <h3>{insight.title}</h3>
              <p>{insight.description}</p>
            </div>
          ))}
        </motion.div>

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
              <p>Moments Auri crafted in response to your mood and voice cues</p>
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
              <p>Songs you've loved and saved from your Aureya sessions</p>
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