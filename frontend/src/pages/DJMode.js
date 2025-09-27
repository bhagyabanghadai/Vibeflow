import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, Send, Volume2, VolumeX, SkipForward, Heart } from "lucide-react";
import axios from "axios";
import YouTube from "react-youtube";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const DJMode = () => {
  const [sessionId] = useState(() => `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);
  const [currentDJ, setCurrentDJ] = useState("vibe");
  const [personalities, setPersonalities] = useState({});
  const [message, setMessage] = useState("");
  const [conversation, setConversation] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [youtubePlayer, setYoutubePlayer] = useState(null);
  const [audioLevel, setAudioLevel] = useState(0);
  const [isListening, setIsListening] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  const messageEndRef = useRef(null);
  const inputRef = useRef(null);

  // Fetch DJ personalities on load
  useEffect(() => {
    fetchPersonalities();
    scrollToBottom();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [conversation]);

  // Audio reactive animation
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setAudioLevel(Math.random() * 100);
      }, 120);
    } else {
      setAudioLevel(0);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const fetchPersonalities = async () => {
    try {
      const response = await axios.get(`${API}/dj/personalities`);
      setPersonalities(response.data.personalities);
    } catch (error) {
      console.error("Error fetching personalities:", error);
    }
  };

  const scrollToBottom = () => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = message;
    setMessage("");
    setIsTyping(true);

    // Add user message to conversation
    setConversation(prev => [...prev, {
      type: "user",
      content: userMessage,
      timestamp: new Date()
    }]);

    try {
      const response = await axios.post(`${API}/dj/chat`, {
        session_id: sessionId,
        message: userMessage,
        dj_personality: currentDJ
      });

      const djResponse = response.data;
      
      // Add DJ response to conversation
      setConversation(prev => [...prev, {
        type: "dj",
        content: djResponse.dj_response,
        personality: currentDJ,
        timestamp: new Date(),
        suggested_song: djResponse.suggested_song
      }]);

      // If DJ suggested a song, search and play it
      if (djResponse.suggested_song) {
        searchAndPlaySong(djResponse.suggested_song.search_query, djResponse.suggested_song);
      }

    } catch (error) {
      console.error("Error chatting with DJ:", error);
      setConversation(prev => [...prev, {
        type: "error",
        content: "Connection lost... Let me reconnect! 🔄",
        timestamp: new Date()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const searchAndPlaySong = async (query, songInfo) => {
    try {
      const response = await axios.get(`${API}/youtube/search/${encodeURIComponent(query)}`);
      if (response.data.results && response.data.results.length > 0) {
        const song = response.data.results[0];
        setCurrentSong({
          ...song,
          artist: songInfo.artist,
          title: songInfo.title
        });
        
        // Log song play
        await axios.post(`${API}/dj/song/play`, {
          session_id: sessionId,
          artist: songInfo.artist,
          title: songInfo.title,
          youtube_id: song.id
        });
      }
    } catch (error) {
      console.error("Error searching for song:", error);
    }
  };

  const onYouTubeReady = (event) => {
    setYoutubePlayer(event.target);
  };

  const onYouTubeStateChange = (event) => {
    setIsPlaying(event.data === 1);
  };

  const togglePlayback = () => {
    if (youtubePlayer) {
      if (isPlaying) {
        youtubePlayer.pauseVideo();
      } else {
        youtubePlayer.playVideo();
      }
    }
  };

  const toggleMute = () => {
    if (youtubePlayer) {
      if (isMuted) {
        youtubePlayer.unMute();
      } else {
        youtubePlayer.mute();
      }
      setIsMuted(!isMuted);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const startListening = () => {
    if ('webkitSpeechRecognition' in window) {
      const recognition = new window.webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setMessage(transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognition.start();
    }
  };

  const getDJInfo = () => {
    return personalities[currentDJ] || { name: "DJ Vibe", style: "🎧 Party & High Energy" };
  };

  const getDJAvatar = () => {
    const avatars = {
      vibe: "🎧",
      whisper: "🌙", 
      retro: "📻"
    };
    return avatars[currentDJ] || "🎧";
  };

  return (
    <div className="dj-mode">
      {/* DJ Selection Bar */}
      <div className="dj-selection-bar">
        {Object.keys(personalities).map((key) => (
          <motion.button
            key={key}
            className={`dj-selector ${currentDJ === key ? 'active' : ''}`}
            onClick={() => setCurrentDJ(key)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="dj-selector-icon">
              {key === 'vibe' ? '🎧' : key === 'whisper' ? '🌙' : '📻'}
            </div>
            <div className="dj-selector-info">
              <span className="dj-name">{personalities[key]?.name}</span>
              <span className="dj-style">{personalities[key]?.style}</span>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Main DJ Interface */}
      <div className="dj-interface">
        
        {/* Left Panel - DJ Avatar */}
        <div className="dj-panel">
          <motion.div
            className="dj-avatar-container"
            animate={{ 
              scale: isPlaying ? [1, 1.05, 1] : 1,
              rotate: isPlaying ? [0, 2, -2, 0] : 0 
            }}
            transition={{ 
              duration: 2,
              repeat: isPlaying ? Infinity : 0,
              repeatType: "reverse"
            }}
          >
            <div className="dj-avatar-main">
              <div className="avatar-core">
                <span className="dj-emoji">{getDJAvatar()}</span>
                <div className="core-glow"></div>
              </div>
              
              {/* Energy Rings */}
              {isPlaying && [...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className={`energy-ring ring-${i + 1}`}
                  animate={{ 
                    scale: [1, 1.5, 1],
                    opacity: [0.6, 0, 0.6]
                  }}
                  transition={{
                    duration: 2 + i * 0.5,
                    repeat: Infinity,
                    delay: i * 0.3
                  }}
                />
              ))}
            </div>

            {/* Audio Visualizer */}
            <div className="audio-visualizer">
              {[...Array(16)].map((_, i) => (
                <div
                  key={i}
                  className="viz-bar"
                  style={{
                    height: `${20 + (audioLevel / (i + 1)) * 1.5}%`,
                    animationDelay: `${i * 0.05}s`,
                    background: `hsl(${200 + i * 10}, 70%, 60%)`
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* DJ Info */}
          <div className="dj-info">
            <h2 className="dj-title">{getDJInfo().name}</h2>
            <p className="dj-subtitle">{getDJInfo().style}</p>
            <div className="dj-status">
              {isPlaying ? (
                <motion.div 
                  className="status-live"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <div className="live-dot"></div>
                  <span>LIVE NOW</span>
                </motion.div>
              ) : (
                <div className="status-ready">Ready to vibe</div>
              )}
            </div>
          </div>
        </div>

        {/* Right Panel - Conversation */}
        <div className="conversation-panel">
          <div className="conversation-area">
            <AnimatePresence>
              {conversation.length === 0 && (
                <motion.div 
                  className="welcome-dj"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <h3>Hey! I'm {getDJInfo().name} 🎧</h3>
                  <p>What's your vibe today? Tell me what you're feeling or what kind of music you want!</p>
                  
                  <div className="quick-vibes">
                    <button 
                      className="vibe-chip" 
                      onClick={() => setMessage("Play something energetic")}
                    >
                      ⚡ Energetic
                    </button>
                    <button 
                      className="vibe-chip" 
                      onClick={() => setMessage("I need chill vibes")}
                    >
                      🌊 Chill
                    </button>
                    <button 
                      className="vibe-chip" 
                      onClick={() => setMessage("Surprise me!")}
                    >
                      🎲 Surprise Me
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {conversation.map((msg, index) => (
              <motion.div
                key={index}
                className={`message ${msg.type}`}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                {msg.type === 'user' ? (
                  <div className="user-message">
                    <div className="message-content">
                      {msg.content}
                    </div>
                  </div>
                ) : msg.type === 'dj' ? (
                  <div className="dj-message">
                    <div className="dj-avatar-small">
                      {getDJAvatar()}
                    </div>
                    <div className="message-content">
                      {msg.content}
                      {msg.suggested_song && (
                        <motion.div 
                          className="song-suggestion"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 }}
                        >
                          <div className="song-info">
                            <div className="song-icon">🎵</div>
                            <div className="song-details">
                              <strong>{msg.suggested_song.title}</strong>
                              <span>{msg.suggested_song.artist}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="error-message">
                    {msg.content}
                  </div>
                )}
              </motion.div>
            ))}

            {isTyping && (
              <motion.div 
                className="typing-indicator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="dj-avatar-small typing-avatar">
                  {getDJAvatar()}
                </div>
                <div className="typing-animation">
                  <div className="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <span className="typing-text">{getDJInfo().name} is thinking...</span>
                </div>
              </motion.div>
            )}
            <div ref={messageEndRef} />
          </div>

          {/* Input Area */}
          <div className="input-area-dj">
            <div className="input-container-dj">
              <div className="input-wrapper">
                <textarea
                  ref={inputRef}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder={`Chat with ${getDJInfo().name}...`}
                  className="message-input-dj"
                  rows="1"
                />
                <div className="input-actions">
                  <motion.button
                    onClick={startListening}
                    className={`voice-btn-dj ${isListening ? 'listening' : ''}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={isListening}
                  >
                    <Mic className="mic-icon" />
                    {isListening && <div className="listening-pulse"></div>}
                  </motion.button>
                  
                  <motion.button
                    onClick={sendMessage}
                    className="send-btn-dj"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={!message.trim() || isTyping}
                  >
                    <Send className="send-icon" />
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Music Player Bar */}
      <AnimatePresence>
        {currentSong && (
          <motion.div
            className="music-player-bar"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
          >
            <div className="player-left">
              <div className="song-artwork">
                <div className="artwork-cover">
                  <div className="artwork-glow"></div>
                  🎵
                </div>
              </div>
              <div className="song-details">
                <div className="song-title">{currentSong.title}</div>
                <div className="song-artist">{currentSong.artist}</div>
              </div>
            </div>

            <div className="player-center">
              <div className="player-controls">
                <motion.button
                  className="control-btn"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <SkipForward className="control-icon prev" />
                </motion.button>
                
                <motion.button
                  onClick={togglePlayback}
                  className="play-pause-btn-main"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {isPlaying ? (
                    <div className="pause-icon">
                      <div className="pause-line"></div>
                      <div className="pause-line"></div>
                    </div>
                  ) : (
                    <div className="play-triangle"></div>
                  )}
                </motion.button>
                
                <motion.button
                  className="control-btn"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <SkipForward className="control-icon" />
                </motion.button>
              </div>
            </div>

            <div className="player-right">
              <motion.button
                className="control-btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Heart className="control-icon" />
              </motion.button>
              
              <motion.button
                onClick={toggleMute}
                className="control-btn"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                {isMuted ? <VolumeX className="control-icon" /> : <Volume2 className="control-icon" />}
              </motion.button>

              <div className="volume-visualizer">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="volume-bar"
                    style={{
                      height: `${30 + (audioLevel / (i + 1)) * 0.7}%`,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Hidden YouTube Player */}
            <div style={{ display: 'none' }}>
              {currentSong && (
                <YouTube
                  videoId={currentSong.id}
                  onReady={onYouTubeReady}
                  onStateChange={onYouTubeStateChange}
                  opts={{
                    height: '0',
                    width: '0',
                    playerVars: { autoplay: 1 },
                  }}
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DJMode;