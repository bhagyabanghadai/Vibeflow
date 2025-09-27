import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mic, Music, Heart, Share2 } from "lucide-react";

const SendVibe = () => {
  const [selectedTrack, setSelectedTrack] = useState(null);
  const [voiceMessage, setVoiceMessage] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [recipientName, setRecipientName] = useState("");

  const popularTracks = [
    { id: 1, title: "Midnight Vibes", artist: "ChillHop Collective", mood: "Chill" },
    { id: 2, title: "Electric Dreams", artist: "Neon Pulse", mood: "Energy" },
    { id: 3, title: "Coffee Shop Jazz", artist: "Smooth Collective", mood: "Relaxed" },
    { id: 4, title: "Nostalgic Waves", artist: "Retro Synth", mood: "Nostalgic" },
  ];

  const startRecording = () => {
    setIsRecording(true);
    // Voice recording logic would go here
    setTimeout(() => {
      setIsRecording(false);
      setVoiceMessage("Hey! I found this amazing track and thought of you. Hope it brings some good vibes to your day! 🎵");
    }, 3000);
  };

  const sendVibe = () => {
    if (selectedTrack && recipientName) {
      // Send vibe logic
      alert(`Vibe sent to ${recipientName}! 🎵✨`);
    }
  };

  return (
    <div className="send-vibe">
      {/* Header */}
      <div className="page-header">
        <motion.div
          className="header-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="page-title">Send a Vibe</h1>
          <p className="page-subtitle">
            Share a song with a personal voice message. 
            Create beautiful musical gifts for friends and loved ones.
          </p>
        </motion.div>
      </div>

      {/* Send Vibe Form */}
      <div className="send-vibe-container">
        
        {/* Step 1: Choose Track */}
        <motion.div
          className="vibe-step"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="step-header">
            <div className="step-number">1</div>
            <h3>Choose Your Track</h3>
          </div>

          <div className="tracks-grid">
            {popularTracks.map((track) => (
              <motion.div
                key={track.id}
                className={`track-option ${selectedTrack?.id === track.id ? 'selected' : ''}`}
                onClick={() => setSelectedTrack(track)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="track-artwork">
                  <Music className="track-icon" />
                  <div className="mood-indicator">{track.mood}</div>
                </div>
                <div className="track-details">
                  <h4>{track.title}</h4>
                  <p>{track.artist}</p>
                </div>
                {selectedTrack?.id === track.id && (
                  <motion.div
                    className="selected-indicator"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    ✓
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Step 2: Record Message */}
        <motion.div
          className="vibe-step"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="step-header">
            <div className="step-number">2</div>
            <h3>Add Your Voice</h3>
          </div>

          <div className="voice-recorder">
            <motion.button
              className={`record-btn ${isRecording ? 'recording' : ''}`}
              onClick={startRecording}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={isRecording}
            >
              <Mic className="mic-icon" />
              {isRecording && <div className="recording-pulse"></div>}
              <span>
                {isRecording ? 'Recording...' : 'Tap to Record'}
              </span>
            </motion.button>

            {voiceMessage && (
              <motion.div
                className="voice-preview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="preview-header">
                  <div className="voice-icon">🎤</div>
                  <span>Your Message Preview</span>
                </div>
                <p className="voice-text">"{voiceMessage}"</p>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Step 3: Send */}
        <motion.div
          className="vibe-step"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="step-header">
            <div className="step-number">3</div>
            <h3>Send to Friend</h3>
          </div>

          <div className="send-form">
            <input
              type="text"
              placeholder="Friend's name or email..."
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              className="recipient-input"
            />

            <motion.button
              className="send-btn-main"
              onClick={sendVibe}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={!selectedTrack || !recipientName}
            >
              <Send className="send-icon" />
              <span>Send Vibe</span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Vibe Preview */}
      {selectedTrack && (
        <motion.div
          className="vibe-preview"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h4>Vibe Preview</h4>
          <div className="preview-card">
            <div className="preview-bg">
              <div className="preview-overlay"></div>
            </div>
            
            <div className="preview-content">
              <div className="preview-header">
                <Heart className="heart-icon" />
                <span>A vibe from you</span>
              </div>
              
              <div className="preview-track">
                <div className="preview-artwork">
                  <Music className="preview-music-icon" />
                </div>
                <div className="preview-info">
                  <h5>{selectedTrack.title}</h5>
                  <p>{selectedTrack.artist}</p>
                </div>
              </div>

              {voiceMessage && (
                <div className="preview-message">
                  <div className="message-bubble">
                    <p>"{voiceMessage}"</p>
                  </div>
                </div>
              )}

              <div className="preview-actions">
                <button className="preview-play">
                  <div className="play-icon-small"></div>
                </button>
                <button className="preview-share">
                  <Share2 className="share-icon" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default SendVibe;