from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Dict, Optional
from agent import get_agent
import uuid
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(title="TECH-CORP AI Agent API")

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, specify the frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simple in-memory history storage
chat_histories: Dict[str, List[Dict[str, str]]] = {}

# Initialize agent
logger.info("Initializing Agent...")
try:
    agent = get_agent()
except Exception as e:
    logger.error(f"Failed to initialize agent: {e}")
    agent = None

class ChatRequest(BaseModel):
    message: str
    session_id: Optional[str] = None

class ChatResponse(BaseModel):
    answer: str
    session_id: Optional[str] = None

class Message(BaseModel):
    role: str
    content: str

@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    if agent is None:
        raise HTTPException(status_code=500, detail="Agent not initialized. Ensure ChromaDB is created and Ollama is running.")
    
    try:
        session_id = request.session_id or str(uuid.uuid4())
        logger.info(f"Received message in session {session_id}: {request.message}")
        
        # Initialize history if new session
        if session_id not in chat_histories:
            chat_histories[session_id] = []

        # Get response from RAG agent
        result = agent.invoke({"input": request.message})
        answer = result["answer"]

        # Store in history
        chat_histories[session_id].append({"role": "user", "content": request.message})
        chat_histories[session_id].append({"role": "assistant", "content": answer})

        return ChatResponse(answer=answer, session_id=session_id)
    except Exception as e:
        logger.error(f"Error in chat endpoint: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/history/{session_id}", response_model=List[Dict[str, str]])
async def get_history(session_id: str):
    if session_id not in chat_histories:
        return []
    return chat_histories[session_id]

@app.get("/")
async def root():
    return {"message": "Welcome to TECH-CORP AI Agent API. Use /chat to interact."}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8005)
