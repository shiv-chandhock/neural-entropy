# NeuralEntropy

## 📊 Overview
NeuralEntropy is a comprehensive full-stack application designed to generate high-quality entropy from various physical and human sources. It provides a robust FastAPI backend for entropy collection and processing, alongside a modern React-based dashboard for real-time visualization and interaction.

![Dashboard Preview](docs/dashboard-preview.png) *(Note: Replace with actual screenshot path)*

## ✨ Features
- **Hardware and Human Entropy Sources:** Aggregates entropy from camera feeds, audio inputs, human interactions, and external streams.
- **Cryptographic Generation:** Generates secure random bytes, passwords, and cryptographic keys.
- **Real-time Dashboard:** A React and TypeScript-powered frontend for monitoring entropy pools and requesting cryptographic assets.
- **RESTful API:** A fast, documented FastAPI backend easily integrable with external systems.

## 🏗️ Architecture
- **Backend:** Python 3, FastAPI, Uvicorn
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS
- **Communication:** Axios (HTTP REST API)

## 📦 Prerequisites
- Node.js (v18 or higher)
- Python (3.10 or higher)
- Docker & Docker Compose (Optional, for containerized setup)

---

## 🚀 Quick Start (Docker)
The easiest way to run the entire stack is using Docker.

1. Ensure Docker and Docker Compose are installed.
2. Build and start the containers:
   ```bash
   docker-compose up -d --build
   ```
3. Access the application:
   - Frontend: `http://localhost:5173` (or port mapped in compose file)
   - Backend API Docs: `http://localhost:8000/docs`

---

## 🛠️ Local Development Setup

### 1. Environment Variables
Before starting, create a `.env` file in the `backend/` directory with the following variables:
```env
STREAM_URL=https://www.youtube.com/watch?v=rnXIjl_Rzy4
JWT_SECRET=neuralentropy-secret
MIN_ENTROPY_SCORE=75
```

### 2. Backend Setup
The backend is built with FastAPI and runs on port 8000.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create and activate a virtual environment:
   ```bash
   # On Windows
   python -m venv venv
   venv\Scripts\activate

   # On macOS/Linux
   python3 -m venv venv
   source venv/bin/activate
   ```

3. Install the required Python dependencies:
   ```bash
   # Make sure the file in the root is named requirements.txt
   pip install -r ../requirements.txt 
   ```

4. Start the backend server:
   ```bash
   python main.py
   ```

### 3. Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install the Node dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```

---

## 🧪 Testing
To run the backend tests:
1. Ensure your virtual environment is activated.
2. Navigate to the `backend/` folder.
3. Run pytest:
   ```bash
   pip install pytest
   pytest tests/
   ```

## 🏗️ Production Build
To create a production-ready build of the frontend:
```bash
cd frontend
npm run build
```
This will generate optimized static assets in the `dist/` directory, which can be served using Nginx or any static file host.

## 🤝 Connecting Frontend and Backend
The frontend connects to the backend through the Axios client located at `frontend/src/api/entropy.ts`. 

```typescript
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/v1',
  timeout: 10000,
});
```
*If running via Docker or in production, ensure `baseURL` is updated to match your deployment environment.*

## 📄 License
MIT License
