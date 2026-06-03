from fastapi import APIRouter, UploadFile, File
import os
import PyPDF2

from app.storage.pdf_store import pdf_text_content
import app.storage.pdf_store as pdf_store

router = APIRouter()

UPLOAD_FOLDER = "uploads"


@router.post("/upload-pdf")
async def upload_pdf(file: UploadFile = File(...)):

    os.makedirs(UPLOAD_FOLDER, exist_ok=True)

    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    extracted_text = ""
    

    with open(file_path, "rb") as pdf_file:

        reader = PyPDF2.PdfReader(pdf_file)

        for page in reader.pages:
            extracted_text += page.extract_text()
            
    pdf_store.pdf_text_content = extracted_text

    return {
        "filename": file.filename,
        "content": extracted_text[:5000]
    }
