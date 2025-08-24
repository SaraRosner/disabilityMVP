
from fastapi import FastAPI, UploadFile, File, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import os, shutil, json

from .db import SessionLocal, Base, engine
from . import crud

# Create tables (SQLite by default)
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Disability MVP API", version="0.3.1")

origins = [
    "http://127.0.0.1:5173",
    "http://localhost:5173",
    "http://127.0.0.1",
    "http://localhost",
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = os.path.dirname(__file__)
STORAGE_ROOT = os.path.join(BASE_DIR, "storage")
os.makedirs(STORAGE_ROOT, exist_ok=True)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

class CreateCaseRequest(BaseModel):
    locale: Optional[str] = "he-IL"

class IntakeData(BaseModel):
    adl: Dict[str, Any] = {}
    conditions: List[str] = []
    work_ability: Optional[str] = None

class PhysicianLetterRequest(BaseModel):
    conditions: List[str] = []
    adl: Dict[str, Any] = {}

@app.get("/health")
def health():
    return {"ok": True}

@app.post("/cases")
def create_case(req: CreateCaseRequest, db=Depends(get_db)):
    c = crud.create_case(db, req.locale or "he-IL")
    case_folder = os.path.join(STORAGE_ROOT, c.id)
    os.makedirs(case_folder, exist_ok=True)
    return {"id": c.id, "status": c.status, "locale": c.locale}

@app.get("/cases")
def list_cases(db=Depends(get_db)):
    return [{"id": c.id, "status": c.status, "locale": c.locale} for c in crud.list_cases(db)]

@app.get("/cases/{case_id}")
def get_case(case_id: str, db=Depends(get_db)):
    c = crud.get_case(db, case_id)
    if not c:
        raise HTTPException(404, "case not found")
    return {
        "id": c.id,
        "status": c.status,
        "locale": c.locale,
        "intake": json.loads(c.intake_json) if c.intake_json else {},
        "documents": [{"id": d.id, "filename": d.filename, "quality_score": d.quality_score} for d in c.documents]
    }

@app.post("/cases/{case_id}/intake")
def submit_intake(case_id: str, data: IntakeData, db=Depends(get_db)):
    c = crud.get_case(db, case_id)
    if not c:
        raise HTTPException(404, "case not found")
    crud.update_intake(db, c, data.model_dump())
    return {"ok": True, "status": c.status}

@app.post("/cases/{case_id}/documents")
async def upload_document(case_id: str, file: UploadFile = File(...), db=Depends(get_db)):
    c = crud.get_case(db, case_id)
    if not c:
        raise HTTPException(404, "case not found")
    dest_dir = os.path.join(STORAGE_ROOT, case_id)
    os.makedirs(dest_dir, exist_ok=True)
    dest_path = os.path.join(dest_dir, file.filename)
    with open(dest_path, "wb") as out:
        shutil.copyfileobj(file.file, out)
    d = crud.add_document(db, c, file.filename, dest_path, 65)
    return {"ok": True, "document": {"id": d.id, "filename": d.filename, "quality_score": d.quality_score}}

@app.get("/cases/{case_id}/documents")
def list_documents(case_id: str, db=Depends(get_db)):
    c = crud.get_case(db, case_id)
    if not c:
        raise HTTPException(404, "case not found")
    return {"documents": [{"id": d.id, "filename": d.filename, "quality_score": d.quality_score} for d in c.documents]}

@app.post("/cases/{case_id}/physician-letter")
def generate_physician_letter(case_id: str, req: PhysicianLetterRequest, db=Depends(get_db)):
    c = crud.get_case(db, case_id)
    if not c:
        raise HTTPException(404, "case not found")
    hebrew_letter = (
        "לכבוד ד\"ר ______, מומחיות: ______\\n\\n"
        "נושא: סיכום עדכני עבור מבקש/ת קצבת נכות כללית\\n\\n"
        "א. אבחנות עיקריות: " + (", ".join(req.conditions) or "____") + "\\n"
        "ב. בדיקות עדכניות (תאריך/תוצאה): ____\\n"
        "ג. טיפול/תרופות קבועות: ____\\n"
        "ד. השפעה תפקודית (ADL): "
    )
    if req.adl:
        adl_parts = [f"{k}: {v}" for k, v in req.adl.items()]
        hebrew_letter += "; ".join(adl_parts)
    else:
        hebrew_letter += "הליכה __, מדרגות __, רחצה __, לבוש __, עבודה __"
    hebrew_letter += "\\n\\nחתימה וחותמת: ____  תאריך: ____\\n"
    return {"draft": hebrew_letter}

@app.post("/cases/{case_id}/committee/simulate")
def simulate_committee(case_id: str, db=Depends(get_db)):
    c = crud.get_case(db, case_id)
    if not c:
        raise HTTPException(404, "case not found")
    questions = [
        "איך את/ה מסתדר/ת בבוקר עם לבוש והיגיינה?",
        "כמה זמן רצוף את/ה יכול/ה לעמוד או ללכת?",
        "האם יש קושי בעלייה/ירידה במדרגות?",
        "האם היו אשפוזים או החמרות לאחרונה?",
        "האם את/ה עובד/ת כיום? אם לא – מה מונע?",
    ]
    return {"questions": questions}

@app.post("/cases/{case_id}/export")
def export_case(case_id: str, db=Depends(get_db)):
    c = crud.get_case(db, case_id)
    if not c:
        raise HTTPException(404, "case not found")
    return {"ok": True, "message": "Export package generated (skeleton)."}
