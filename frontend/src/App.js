import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

// Components
import Navigation from "./components/Navigation";
import LandingPage from "./pages/LandingPage";
import DJMode from "./pages/DJMode";
import PersonalitySelection from "./pages/PersonalitySelection";
import VibeRooms from "./pages/VibeRooms";
import SendVibe from "./pages/SendVibe";
import Library from "./pages/Library";
import AudioProvider from "./context/AudioContext";

// Page transition variants
const pageVariants = {
  initial: {
    opacity: 0,
    scale: 0.98,
    y: 20
  },
  in: {
    opacity: 1,
    scale: 1,
    y: 0
  },
  out: {
    opacity: 0,
    scale: 1.02,
    y: -20
  }
};

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.6
};

// Animated Routes Component
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route 
          path="/" 
          element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <LandingPage />
            </motion.div>
          } 
        />
        <Route 
          path="/dj" 
          element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <DJMode />
            </motion.div>
          } 
        />
        <Route 
          path="/personalities" 
          element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <PersonalitySelection />
            </motion.div>
          } 
        />
        <Route 
          path="/vibe-rooms" 
          element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <VibeRooms />
            </motion.div>
          } 
        />
        <Route 
          path="/send-vibe" 
          element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <SendVibe />
            </motion.div>
          } 
        />
        <Route 
          path="/library" 
          element={
            <motion.div
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
            >
              <Library />
            </motion.div>
          } 
        />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <AudioProvider>
      <Router>
        <div className="App">
          {/* Ambient Background System */}
          <div className="ambient-universe">
            <div className="cosmic-orb orb-1"></div>
            <div className="cosmic-orb orb-2"></div>
            <div className="cosmic-orb orb-3"></div>
            <div className="cosmic-orb orb-4"></div>
            <div className="particle-field"></div>
            <div className="neural-network"></div>
          </div>

          {/* Navigation */}
          <Navigation />

          {/* Main Content with Page Transitions */}
          <main className="main-content">
            <AnimatedRoutes />
          </main>
        </div>
      </Router>
    </AudioProvider>
  );
}

export default App;