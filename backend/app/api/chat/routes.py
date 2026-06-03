from fastapi import APIRouter
from google import genai

from app.core.config import GEMINI_API_KEY
import app.storage.pdf_store as pdf_store

router = APIRouter()

client = genai.Client(api_key=GEMINI_API_KEY) if GEMINI_API_KEY else None


def generate_response(prompt: str):
    if not client:
        return "Gemini API key is not configured. Add GEMINI_API_KEY to backend/.env."

    full_prompt = f"""
You are an advanced AI Study Assistant.

Your identity:
- You are NOT Google Gemini
- You are NOT a generic AI model
- You are a personalized AI Study Assistant

Your behavior:
- Help students learn concepts clearly
- Explain topics step-by-step
- Use headings and bullet points
- Use simple student-friendly language
- Give examples when possible
- Create structured answers
- Be supportive and educational

Formatting rules:
- Use proper headings
- Use bullet points when needed
- Keep answers clean and readable

Study Notes:
{pdf_store.pdf_text_content}

Student Question:
{prompt}
"""

    try:

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=full_prompt
        )

        return response.text

    except Exception as e:

        return f"Gemini API Error: {str(e)}"


@router.post("/chat")
def chat(prompt: str):

    ai_response = generate_response(prompt)

    return {
        "response": ai_response
    }
