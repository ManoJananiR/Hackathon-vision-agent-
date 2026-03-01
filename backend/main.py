import os
from fastapi import FastAPI
from dotenv import load_dotenv
from stream_video import StreamVideo

load_dotenv()  # 🔥 loads .env file

app = FastAPI()

api_key = os.getenv("STREAM_API_KEY")
api_secret = os.getenv("STREAM_API_SECRET")

if not api_key or not api_secret:
    raise ValueError("Stream API key/secret missing. Check .env file.")

client = StreamVideo(api_key=api_key, api_secret=api_secret)


@app.get("/token")
def get_token():
    user_id = "candidate123"

    token = client.generate_token(user_id)

    return {
        "user_id": user_id,
        "token": token,
    }
