
import json
from sqlalchemy.orm import Session
from .models import Case, Document

def create_case(db: Session, locale: str = "he-IL") -> Case:
    c = Case(locale=locale, status="intake")
    db.add(c); db.commit(); db.refresh(c)
    return c

def list_cases(db: Session):
    return db.query(Case).all()

def get_case(db: Session, case_id: str) -> Case | None:
    return db.query(Case).filter(Case.id == case_id).first()

def update_intake(db: Session, case: Case, intake: dict):
    case.intake_json = json.dumps(intake, ensure_ascii=False)
    case.status = "collecting"
    db.add(case); db.commit(); db.refresh(case)
    return case

def add_document(db: Session, case: Case, filename: str, path: str, quality: int = 65) -> Document:
    d = Document(case=case, filename=filename, path=path, quality_score=quality)
    db.add(d); db.commit(); db.refresh(d)
    return d
