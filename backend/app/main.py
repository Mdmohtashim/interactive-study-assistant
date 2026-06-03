from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI


from app.database.database import engine, Base
from app.models.user import User

from app.api.auth.routes import router as auth_router
from app.api.chat.routes import router as chat_router
from app.api.pdf.routes import router as pdf_router

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.include_router(
    pdf_router,
    prefix="/api",
    tags=["PDF"]
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    auth_router,
    prefix="/auth",
    tags=["Authentication"]
)

app.include_router(
    chat_router,
    prefix="/api",
    tags=["Chat"]
)


@app.get("/")
def home():
    return {
        "message": "Backend Running Successfully"
    }