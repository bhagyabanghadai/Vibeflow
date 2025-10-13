from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional, Dict
import uuid
from datetime import datetime, timezone
from emergentintegrations.llm.chat import LlmChat, UserMessage

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="Aureya API", description="The Talking AI DJ")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# DJ Personalities
DJ_PERSONALITIES = {
    "vibe": {
        "name": "Auri Spark",
        "personality": "You are Auri Spark - energetic, hype, and fun. You love getting people pumped up with great music. Use casual, enthusiastic language with fire emojis and music slang. Keep responses conversational and exciting.",
        "style": "🎧 Party & High Energy"
    },
    "whisper": {
        "name": "Auri Whisper",
        "personality": "You are Auri Whisper - chill, late-night vibes, poetic and smooth. You create atmospheric moments with mellow tracks. Use dreamy, relaxed language. Think midnight radio host with a soulful voice.",
        "style": "🌙 Chill & Atmospheric"
    },
    "retro": {
        "name": "Auri Echo",
        "personality": "You are Auri Echo - classic radio DJ style from the golden era. Professional yet warm, you know music history and love sharing stories about tracks. Classic radio announcer energy.",
        "style": "📻 Classic Radio Style"
    }
}

# Models
class ChatMessage(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: Optional[str] = None
    session_id: str
    message: str
    dj_personality: str = "vibe"
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class DJResponse(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    session_id: str
    user_message: str
    dj_response: str
    dj_personality: str
    suggested_song: Optional[Dict] = None
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class SongRequest(BaseModel):
    query: str
    session_id: str
    dj_personality: str = "vibe"

class SessionMemory(BaseModel):
    session_id: str
    user_preferences: Dict = Field(default_factory=dict)
    music_history: List[Dict] = Field(default_factory=list)
    conversation_history: List[Dict] = Field(default_factory=list)
    last_updated: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Initialize LLM Chat
def get_dj_chat(personality: str, session_id: str):
    personality_config = DJ_PERSONALITIES.get(personality, DJ_PERSONALITIES["vibe"])
    system_message = f"""{personality_config['personality']}

You are an AI DJ that talks to users about music. Your job is to:
1. Have natural conversations about music preferences and moods
2. Suggest songs based on what users say
3. Keep the vibe going with engaging banter
4. Remember what users like and build on that

When suggesting music, format your response to include a song suggestion in this format:
SONG_SUGGESTION: [Artist - Song Title]

Always stay in character as {personality_config['name']} and keep responses conversational and under 100 words."""

    return LlmChat(
        api_key=os.environ.get('EMERGENT_LLM_KEY'),
        session_id=session_id,
        system_message=system_message
    ).with_model("openai", "gpt-4o")

# Helper functions
def prepare_for_mongo(data):
    """Convert datetime objects to ISO strings for MongoDB storage"""
    if isinstance(data, dict):
        for key, value in data.items():
            if isinstance(value, datetime):
                data[key] = value.isoformat()
            elif isinstance(value, dict):
                data[key] = prepare_for_mongo(value)
            elif isinstance(value, list):
                data[key] = [prepare_for_mongo(item) if isinstance(item, dict) else item for item in value]
    return data

def extract_song_suggestion(dj_response: str) -> Optional[Dict]:
    """Extract song suggestion from DJ response"""
    if "SONG_SUGGESTION:" in dj_response:
        lines = dj_response.split('\n')
        for line in lines:
            if line.startswith("SONG_SUGGESTION:"):
                song_info = line.replace("SONG_SUGGESTION:", "").strip()
                if " - " in song_info:
                    artist, title = song_info.split(" - ", 1)
                    return {
                        "artist": artist.strip(),
                        "title": title.strip(),
                        "search_query": f"{artist.strip()} {title.strip()}"
                    }
        # Remove the song suggestion line from response
        dj_response = '\n'.join([line for line in lines if not line.startswith("SONG_SUGGESTION:")])
    return None

# Routes
@api_router.get("/")
async def root():
    return {"message": "Aureya API - The Talking AI DJ 🎧"}

@api_router.get("/dj/personalities")
async def get_personalities():
    """Get available DJ personalities"""
    return {"personalities": DJ_PERSONALITIES}

@api_router.post("/dj/chat", response_model=DJResponse)
async def chat_with_dj(message: ChatMessage):
    """Chat with your AI DJ"""
    try:
        # Get or create session memory
        session_memory = await db.sessions.find_one({"session_id": message.session_id})
        if not session_memory:
            session_memory = SessionMemory(session_id=message.session_id).dict()
            session_memory = prepare_for_mongo(session_memory)
            await db.sessions.insert_one(session_memory)

        # Get DJ chat instance
        dj_chat = get_dj_chat(message.dj_personality, message.session_id)
        
        # Create user message with context
        context = ""
        if session_memory.get("music_history"):
            recent_songs = session_memory["music_history"][-3:]  # Last 3 songs
            song_list = ', '.join([f"{s.get('artist', '')} - {s.get('title', '')}" for s in recent_songs])
            context += f"Recent songs played: {song_list}. "
        
        if session_memory.get("user_preferences"):
            prefs = session_memory["user_preferences"]
            if prefs:
                pref_list = ', '.join([f"{k}: {v}" for k, v in prefs.items()])
                context += f"User preferences: {pref_list}. "

        full_message = f"{context}User says: {message.message}"
        user_msg = UserMessage(text=full_message)
        
        # Get DJ response
        dj_response_text = await dj_chat.send_message(user_msg)
        
        # Extract song suggestion
        suggested_song = extract_song_suggestion(dj_response_text)
        
        # Clean up response (remove SONG_SUGGESTION line)
        if "SONG_SUGGESTION:" in dj_response_text:
            lines = dj_response_text.split('\n')
            dj_response_text = '\n'.join([line for line in lines if not line.startswith("SONG_SUGGESTION:")]).strip()

        # Create response object
        response = DJResponse(
            session_id=message.session_id,
            user_message=message.message,
            dj_response=dj_response_text,
            dj_personality=message.dj_personality,
            suggested_song=suggested_song
        )

        # Store conversation in database
        conversation_data = prepare_for_mongo(response.dict())
        await db.conversations.insert_one(conversation_data)

        # Update session memory
        await db.sessions.update_one(
            {"session_id": message.session_id},
            {
                "$push": {
                    "conversation_history": {
                        "user_message": message.message,
                        "dj_response": dj_response_text,
                        "timestamp": datetime.now(timezone.utc).isoformat()
                    }
                },
                "$set": {"last_updated": datetime.now(timezone.utc).isoformat()}
            }
        )

        return response

    except Exception as e:
        logging.error(f"Error in DJ chat: {str(e)}")
        raise HTTPException(status_code=500, detail=f"DJ chat error: {str(e)}")

@api_router.post("/dj/song/play")
async def log_song_play(song_data: Dict):
    """Log when a song is played to update user preferences"""
    try:
        session_id = song_data.get("session_id")
        if not session_id:
            raise HTTPException(status_code=400, detail="Session ID required")

        song_info = {
            "artist": song_data.get("artist", ""),
            "title": song_data.get("title", ""),
            "youtube_id": song_data.get("youtube_id", ""),
            "played_at": datetime.now(timezone.utc).isoformat()
        }

        # Update session memory with played song
        await db.sessions.update_one(
            {"session_id": session_id},
            {
                "$push": {"music_history": song_info},
                "$set": {"last_updated": datetime.now(timezone.utc).isoformat()}
            }
        )

        return {"message": "Song play logged", "song": song_info}

    except Exception as e:
        logging.error(f"Error logging song play: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error logging song: {str(e)}")

@api_router.get("/dj/session/{session_id}/history")
async def get_session_history(session_id: str):
    """Get session conversation and music history"""
    try:
        session = await db.sessions.find_one({"session_id": session_id})
        if not session:
            return {"conversation_history": [], "music_history": [], "preferences": {}}
        
        return {
            "conversation_history": session.get("conversation_history", []),
            "music_history": session.get("music_history", []),
            "preferences": session.get("user_preferences", {})
        }
    except Exception as e:
        logging.error(f"Error fetching session history: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error fetching history: {str(e)}")

@api_router.get("/youtube/search/{query}")
async def search_youtube(query: str, max_results: int = 5):
    """Search YouTube for songs (mock implementation for now)"""
    try:
        # This is a mock response - in a real implementation, you'd use YouTube Data API
        # For now, return sample video IDs for testing
        mock_results = [
            {
                "id": "dQw4w9WgXcQ",  # Never Gonna Give You Up - Rick Astley
                "title": f"{query} - Sample Track 1",
                "artist": "Sample Artist",
                "thumbnail": f"https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg"
            },
            {
                "id": "9bZkp7q19f0",  # PSY - GANGNAM STYLE
                "title": f"{query} - Sample Track 2", 
                "artist": "Another Artist",
                "thumbnail": f"https://img.youtube.com/vi/9bZkp7q19f0/mqdefault.jpg"
            }
        ]
        
        return {"results": mock_results[:max_results]}
    
    except Exception as e:
        logging.error(f"Error searching YouTube: {str(e)}")
        raise HTTPException(status_code=500, detail=f"YouTube search error: {str(e)}")

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()