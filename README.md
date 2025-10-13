# Aureya – The Talking AI DJ

> **Tagline:** Your Music. Your Mood. Your World.

Aureya is an immersive, voice-driven music companion that listens, understands, and adapts. Instead of static playlists, Aureya introduces Auri – an evolving AI DJ who converses with listeners, senses emotion, and curates music that mirrors how you feel in the moment. With GeoSound exploration, adaptive playback, and a living mood graph, Aureya transforms listening into a conversational journey across cultures.

## Core Pillars

- **Conversational AI DJ** – Talk naturally to Auri to request moods, energy levels, or locations. The assistant responds in a warm, human tone while recommending tracks that match the vibe.
- **Emotion-Adaptive Engine** – Voice tone, time of day, and listening behaviour flow into a continuously adjusting soundtrack. Tempo, genre, and intensity evolve with you.
- **GeoSound Discovery** – Travel the world through sound. Explore city soundscapes, discover independent artists pinned to their region, and share sound postcards with friends.
- **Learning Musical DNA** – Aureya observes skips, replays, and contextual cues to build a personal profile, anticipating needs before you ask.
- **Mood Graph Insights** – Visualise how your energy shifts throughout the day, which regions you explored, and how Aureya supported your focus, rest, or celebration.

## Repository Structure

```text
backend/   # FastAPI service for conversational AI and persistence
frontend/  # React experience showcasing Auri, GeoSound, and mood insights
tests/     # Automated checks
```

### Backend Highlights
- FastAPI service configured as the **Aureya API** with updated Auri personas (Spark, Whisper, Echo).
- MongoDB persistence for sessions, conversation history, and adaptive preferences.
- LLM-powered conversations via Emergent Integrations with structured song suggestion parsing.

### Frontend Highlights
- Premium React interface with animated navigation, immersive landing page, and adaptive pages for DJ conversations, GeoSound map previews, mood graph insights, and sound postcards.
- Brand language updated across navigation, hero content, and feature sections to reflect Aureya’s global, emotion-aware experience.
- Sample data showcases Auri curating music across Kerala, Lagos, Tokyo, and Reykjavík.

## Getting Started

1. Install dependencies for each workspace:
   ```bash
   cd backend && pip install -r requirements.txt
   cd ../frontend && npm install
   ```
2. Configure environment variables:
   - `MONGO_URL`
   - `DB_NAME`
   - `EMERGENT_LLM_KEY`
   - `CORS_ORIGINS`
3. Run the backend API:
   ```bash
   uvicorn server:app --reload
   ```
4. Launch the frontend experience:
   ```bash
   npm start
   ```

## Vision

Aureya reimagines music streaming as a living conversation. By blending emotion AI, geography, and adaptive learning, the project aims to deliver a musical companion that feels personal, culturally aware, and deeply human.
