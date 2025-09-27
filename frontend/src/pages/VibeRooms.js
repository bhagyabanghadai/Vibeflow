import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Music, Play, Plus, Crown, Heart, MessageCircle } from "lucide-react";

const VibeRooms = () => {
  const [activeRooms, setActiveRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  useEffect(() => {
    // Mock data for demo
    setActiveRooms([
      {
        id: 1,
        name: "Late Night Study Vibes",
        dj: "DJ Whisper",
        djEmoji: "🌙",
        currentSong: "Moonlight Sonata (Lo-Fi Remix)",
        artist: "ChillHop Collective",
        listeners: 127,
        mood: "Chill",
        color: "from-blue-500 to-cyan-500",
        isLive: true
      },
      {
        id: 2,
        name: "Friday Night Energy 🔥",
        dj: "DJ Vibe",
        djEmoji: "🎧",
        currentSong: "Electric Dreams",
        artist: "Neon Pulse",
        listeners: 342,
        mood: "Hype",
        color: "from-purple-500 to-pink-500",
        isLive: true
      },
      {
        id: 3,
        name: "Classic Rock Journey",
        dj: "DJ Retro",
        djEmoji: "📻",
        currentSong: "Bohemian Rhapsody",
        artist: "Queen",
        listeners: 89,
        mood: "Classic",
        color: "from-orange-500 to-red-500",
        isLive: true
      },
      {
        id: 4,
        name: "Morning Coffee Beats",
        dj: "DJ Whisper",
        djEmoji: "🌙",
        currentSong: "Coffee Shop Jazz",
        artist: "Smooth Collective",
        listeners: 203,
        mood: "Relaxed",
        color: "from-green-500 to-teal-500",
        isLive: true
      }
    ]);
  }, []);

  const joinRoom = (room) => {
    setSelectedRoom(room);
    // In a real app, this would connect to the room's audio stream
  };

  const createRoom = () => {
    setShowCreateModal(true);
  };

  return (
    <div className="vibe-rooms">
      {/* Header */}
      <div className="page-header">
        <motion.div
          className="header-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="page-title">Live Vibe Rooms</h1>
          <p className="page-subtitle">
            Join synchronized listening sessions with friends worldwide. 
            Same music, same moment, shared experience.
          </p>
        </motion.div>

        <motion.button
          className="create-room-btn"
          onClick={createRoom}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Plus className="btn-icon" />
          <span>Create Room</span>
        </motion.button>
      </div>

      {/* Active Rooms Grid */}
      <div className="rooms-grid">
        {activeRooms.map((room, index) => (
          <motion.div
            key={room.id}
            className="room-card"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 0.6, 
              delay: index * 0.1,
              type: "spring",
              stiffness: 100
            }}
            whileHover={{ 
              y: -8, 
              scale: 1.02,
              transition: { duration: 0.2 }
            }}
          >
            {/* Room Background */}
            <div className={`room-bg bg-gradient-to-br ${room.color}`}>
              <div className="room-overlay"></div>
            </div>

            {/* Live Indicator */}
            {room.isLive && (
              <div className="live-indicator">
                <div className="live-dot"></div>
                <span>LIVE</span>
              </div>
            )}

            {/* Room Content */}
            <div className="room-content">
              {/* Room Header */}
              <div className="room-header">
                <div className="dj-info">
                  <div className="dj-avatar">
                    <span>{room.djEmoji}</span>
                    <div className="avatar-pulse"></div>
                  </div>
                  <div className="dj-details">
                    <h3 className="room-name">{room.name}</h3>
                    <p className="dj-name">hosted by {room.dj}</p>
                  </div>
                </div>
                
                <div className="mood-tag">
                  {room.mood}
                </div>
              </div>

              {/* Current Song */}
              <div className="current-song">
                <div className="song-icon">
                  <Music className="music-icon" />
                  <div className="music-pulse"></div>
                </div>
                <div className="song-info">
                  <h4 className="song-title">{room.currentSong}</h4>
                  <p className="song-artist">{room.artist}</p>
                </div>
              </div>

              {/* Room Stats */}
              <div className="room-stats">
                <div className="stat">
                  <Users className="stat-icon" />
                  <span>{room.listeners} listening</span>
                </div>
                <div className="stat">
                  <Heart className="stat-icon" />
                  <span>4.9k likes</span>
                </div>
              </div>

              {/* Audio Visualizer */}
              <div className="room-visualizer">
                {[...Array(12)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="viz-bar"
                    animate={{
                      height: [
                        `${20 + Math.random() * 40}%`,
                        `${30 + Math.random() * 50}%`,
                        `${20 + Math.random() * 40}%`
                      ]
                    }}
                    transition={{
                      duration: 1 + Math.random(),
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.1
                    }}
                  />
                ))}
              </div>

              {/* Join Button */}
              <motion.button
                className="join-room-btn"
                onClick={() => joinRoom(room)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Play className="btn-icon" />
                <span>Join Room</span>
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Room Player Modal */}
      <AnimatePresence>
        {selectedRoom && (
          <motion.div
            className="room-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedRoom(null)}
          >
            <motion.div
              className="room-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`modal-bg bg-gradient-to-br ${selectedRoom.color}`}>
                <div className="modal-overlay"></div>
              </div>

              <div className="modal-content">
                <div className="modal-header">
                  <div className="room-info">
                    <h2>{selectedRoom.name}</h2>
                    <p>hosted by {selectedRoom.dj}</p>
                  </div>
                  <button 
                    className="close-btn"
                    onClick={() => setSelectedRoom(null)}
                  >
                    ✕
                  </button>
                </div>

                <div className="modal-player">
                  <div className="now-playing">
                    <div className="song-artwork">
                      <div className="artwork-glow"></div>
                      <Music className="artwork-icon" />
                    </div>
                    <div className="song-details">
                      <h3>{selectedRoom.currentSong}</h3>
                      <p>{selectedRoom.artist}</p>
                    </div>
                  </div>

                  <div className="player-controls">
                    <motion.button
                      className="control-btn"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Heart className="control-icon" />
                    </motion.button>
                    
                    <motion.button
                      className="play-btn-main"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Play className="play-icon" />
                    </motion.button>
                    
                    <motion.button
                      className="control-btn"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <MessageCircle className="control-icon" />
                    </motion.button>
                  </div>
                </div>

                <div className="room-chat">
                  <div className="chat-header">
                    <Users className="chat-icon" />
                    <span>{selectedRoom.listeners} listeners</span>
                  </div>
                  
                  <div className="chat-messages">
                    <div className="chat-message">
                      <span className="username">MusicLover23:</span>
                      <span>This track is fire! 🔥</span>
                    </div>
                    <div className="chat-message">
                      <span className="username">{selectedRoom.dj}:</span>
                      <span>Thanks! Here's another one for you all 🎵</span>
                    </div>
                  </div>

                  <div className="chat-input">
                    <input 
                      type="text" 
                      placeholder="Chat with the room..." 
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Room Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            className="create-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCreateModal(false)}
          >
            <motion.div
              className="create-modal"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2>Create Your Vibe Room</h2>
              <p>Start a listening session and invite friends to join your musical journey</p>
              
              <div className="create-form">
                <input 
                  type="text" 
                  placeholder="Room name..." 
                  className="room-input"
                />
                
                <select className="dj-select">
                  <option>Choose your DJ</option>
                  <option>DJ Vibe - Party & Energy</option>
                  <option>DJ Whisper - Chill & Atmospheric</option>
                  <option>DJ Retro - Classic Radio Style</option>
                </select>

                <div className="create-actions">
                  <button 
                    className="cancel-btn"
                    onClick={() => setShowCreateModal(false)}
                  >
                    Cancel
                  </button>
                  <button className="create-btn">
                    Create Room
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VibeRooms;