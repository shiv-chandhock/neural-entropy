from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from entropy.camera import CameraEntropy
from entropy.audio import AudioEntropy
from entropy.human import HumanEntropy
from entropy.pool import EntropyPool
from entropy.conditioner import Conditioner
from api.routes import router
from entropy.stream import StreamEntropy
from dotenv import load_dotenv
import uvicorn
import os

load_dotenv()
app = FastAPI(title="NueralEntropy API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

pool = EntropyPool()
conditioner = Conditioner()
camera = CameraEntropy()
audio = AudioEntropy()
human = HumanEntropy()
stream = StreamEntropy(url=os.getenv("STREAM_URL", ""))
app.include_router(router, prefix="/api/v1")

@app.get("/health")
def health():
    return{"status": "running", "service": "NueralEntropy API"}

if __name__ =="__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)