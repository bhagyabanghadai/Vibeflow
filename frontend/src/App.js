import React, { useState, useEffect, useRef } from "react";
import "./App.css";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import YouTube from "react-youtube";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Generate unique session ID
const generateSessionId = () => `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

const VibeFlow = () => {
  const [sessionId] = useState(() => generateSessionId());
  const [currentDJ, setCurrentDJ] = useState("vibe");
  const [personalities, setPersonalities] = useState({});
  const [message, setMessage] = useState("");
  const [conversation, setConversation] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [youtubePlayer, setYoutubePlayer] = useState(null);
  const [audioLevel, setAudioLevel] = useState(0);
  const [isListening, setIsListening] = useState(false);
  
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

  // Simulate audio level animation when music plays
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setAudioLevel(Math.random() * 100);
      }, 150);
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
        content: "Sorry, I'm having trouble connecting right now. Try again!",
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
        setShowPlayer(true);
        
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
    // YouTube player states: -1 (unstarted), 0 (ended), 1 (playing), 2 (paused), 3 (buffering), 5 (cued)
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

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setMessage(transcript);
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } else {
      alert('Speech recognition not supported in this browser');
    }
  };

  const getDJInfo = () => {
    return personalities[currentDJ] || { name: "DJ Vibe", style: "🎧 Party & High Energy" };
  };

  return (
    <div className="vibeflow-app">
      {/* Ambient Background */}
      <div className="ambient-bg">
        <div className="gradient-orb orb-1" style={{
          transform: `scale(${1 + audioLevel / 200})`,
          opacity: 0.3 + audioLevel / 300
        }}></div>
        <div className="gradient-orb orb-2" style={{
          transform: `scale(${1 + audioLevel / 150}) rotate(${audioLevel * 2}deg)`,
          opacity: 0.2 + audioLevel / 400
        }}></div>
        <div className="gradient-orb orb-3" style={{
          transform: `scale(${1 + audioLevel / 250})`,
          opacity: 0.25 + audioLevel / 350
        }}></div>
      </div>

      {/* Header */}
      <header className="app-header">
        <motion.div 
          className="logo-section"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="app-title">VibeFlow</h1>
          <p className="app-subtitle">Your Personal AI DJ</p>
        </motion.div>

        {/* DJ Selector */}
        <div className="dj-selector">
          {Object.keys(personalities).map((key) => (
            <motion.button
              key={key}
              className={`dj-btn ${currentDJ === key ? 'active' : ''}`}
              onClick={() => setCurrentDJ(key)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="dj-name">{personalities[key]?.name}</span>
              <span className="dj-style">{personalities[key]?.style}</span>
            </motion.button>
          ))}
        </div>
      </header>

      {/* Main Chat Interface */}
      <main className="chat-container">
        <div className="conversation-area">
          <AnimatePresence>
            {conversation.length === 0 && (
              <motion.div 
                className="welcome-message"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <h2>Hey! I'm {getDJInfo().name} 🎧</h2>
                <p>Tell me what you're feeling or what kind of music you want to vibe to!</p>
                <div className="quick-suggestions">
                  <button 
                    className="suggestion-btn" 
                    onClick={() => setMessage("Play something with a sick drop")}
                    data-testid="quick-suggestion-drop"
                  >
                    Something with a sick drop 🔥
                  </button>
                  <button 
                    className="suggestion-btn" 
                    onClick={() => setMessage("I need some chill vibes")}
                    data-testid="quick-suggestion-chill"
                  >
                    Chill vibes 🌙
                  </button>
                  <button 
                    className="suggestion-btn" 
                    onClick={() => setMessage("Surprise me with a hidden gem")}
                    data-testid="quick-suggestion-surprise"
                  >
                    Surprise me! 💎
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {conversation.map((msg, index) => (
            <motion.div
              key={index}
              className={`message ${msg.type}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              {msg.type === 'user' ? (
                <div className="user-message">
                  <div className="message-content" data-testid={`user-message-${index}`}>
                    {msg.content}
                  </div>
                </div>
              ) : msg.type === 'dj' ? (
                <div className="dj-message">
                  <div className="dj-avatar">
                    {msg.personality === 'vibe' ? '🎧' : 
                     msg.personality === 'whisper' ? '🌙' : '📻'}
                  </div>
                  <div className="message-content" data-testid={`dj-message-${index}`}>
                    {msg.content}
                    {msg.suggested_song && (
                      <div className="song-suggestion" data-testid={`song-suggestion-${index}`}>
                        🎵 <strong>{msg.suggested_song.artist} - {msg.suggested_song.title}</strong>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="error-message" data-testid={`error-message-${index}`}>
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
              <div className="dj-avatar">
                {currentDJ === 'vibe' ? '🎧' : 
                 currentDJ === 'whisper' ? '🌙' : '📻'}
              </div>
              <div className="typing-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </motion.div>
          )}
          <div ref={messageEndRef} />
        </div>

        {/* Input Area */}
        <div className="input-area">
          <div className="input-container">
            <textarea
              ref={inputRef}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder={`Chat with ${getDJInfo().name}...`}
              className="message-input"
              rows="1"
              data-testid="message-input"
            />
            <motion.button
              onClick={startListening}
              className={`voice-btn ${isListening ? 'listening' : ''}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              disabled={isListening}
              data-testid="voice-input-btn"
            >
              🎤
            </motion.button>
            <motion.button
              onClick={sendMessage}
              className="send-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={!message.trim() || isTyping}
              data-testid="send-message-btn"
            >
              Send
            </motion.button>
          </div>
        </div>
      </main>

      {/* Music Player */}
      <AnimatePresence>
        {showPlayer && currentSong && (
          <motion.div
            className="music-player"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", damping: 25 }}
          >
            <div className="player-content">
              <div className="song-info">
                <div className="song-title" data-testid="current-song-title">
                  {currentSong.title}
                </div>
                <div className="song-artist" data-testid="current-song-artist">
                  {currentSong.artist}
                </div>
              </div>
              
              <div className="player-controls">
                <motion.button
                  onClick={togglePlayback}
                  className="play-pause-btn"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  data-testid="play-pause-btn"
                >
                  {isPlaying ? '⏸️' : '▶️'}
                </motion.button>
                <motion.button
                  onClick={() => setShowPlayer(false)}
                  className="close-btn"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  data-testid="close-player-btn"
                >
                  ✕
                </motion.button>
              </div>

              <div className="visualizer">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="visualizer-bar"
                    style={{
                      height: `${20 + (audioLevel / (i + 1)) * 0.8}%`,
                      animationDelay: `${i * 0.1}s`
                    }}
                  ></div>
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
                    playerVars: {
                      autoplay: 1,
                    },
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

function App() {
  return (
    <div className="App">
      <VibeFlow />
    </div>
  );
}

export default App;