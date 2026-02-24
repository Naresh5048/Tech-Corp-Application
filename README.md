# TECH-CORP AI Agent

This project is an AI-powered assistant for TECH-CORP employees. It uses LangChain, Ollama (Qwen2:0.5b), ChromaDB, and FastAPI to provide answers about company policies, leave limits, and other internal data using a RAG (Retrieval-Augmented Generation) pipeline.

## Features
- **Synthetic Data**: Includes pre-generated company policies and info.
- **RAG Pipeline**: Retrieves relevant context from local ChromaDB ($k=3$).
- **LangChain & Ollama**: Powered by `qwen2:0.5b` model running locally via Ollama.
- **FastAPI Backend**: Provides endpoints for chat and session history.

## Prerequisites
1. **Ollama**: Ensure Ollama is installed.
2. **Model**: Download the Qwen2 0.5B model:
   ```bash
   ollama pull qwen2:0.5b
   ```

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Ingest Data**:
   Process the synthetic data into the vector database:
   ```bash
   python ingest.py
   ```

3. **Run the Full Application**:
   We have provided a launcher script to start both the Backend and Frontend at once:
   ```powershell
   ./run_chatbot.ps1
   ```
   *Note: This will open two new terminal windows.*

4. **Access the UI**:
   Open your browser to: **[http://localhost:5173](http://localhost:5173)**

## API Endpoints

### 1. Chat
- **URL**: `/chat`
- **Method**: `POST`
- **Payload**:
  ```json
  {
    "message": "What is the annual leave limit?",
    "session_id": "optional-uuid"
  }
  ```

### 2. History
- **URL**: `/history/{session_id}`
- **Method**: `GET`
- **Result**: Returns the list of messages for that session.

## Testing with PowerShell
```powershell
Invoke-RestMethod -Method Post -Uri "http://localhost:8005/chat" -ContentType "application/json" -Body '{"message": "What is the annual leave limit?"}'
```

## Project Structure
- `data/`: Contains synthetic text files.
- `ingest.py`: Script to process data and create ChromaDB.
- `agent.py`: Agent logic and RAG pipeline definition.
- `main.py`: FastAPI server implementation.
- `requirements.txt`: Python package dependencies.
