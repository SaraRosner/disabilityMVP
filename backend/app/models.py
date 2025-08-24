
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import String, Text, ForeignKey, Integer
from .db import Base
import uuid

def uuid_str() -> str:
    return str(uuid.uuid4())

class Case(Base):
    __tablename__ = "cases"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=uuid_str)
    status: Mapped[str] = mapped_column(String(50), default="intake", nullable=False)
    locale: Mapped[str] = mapped_column(String(10), default="he-IL", nullable=False)
    intake_json: Mapped[str | None] = mapped_column(Text, nullable=True)
    documents = relationship("Document", back_populates="case", cascade="all, delete-orphan")

class Document(Base):
    __tablename__ = "documents"
    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    case_id: Mapped[str] = mapped_column(String(36), ForeignKey("cases.id", ondelete="CASCADE"))
    filename: Mapped[str] = mapped_column(String(255))
    path: Mapped[str] = mapped_column(Text)
    quality_score: Mapped[int] = mapped_column(Integer, default=0)
    case = relationship("Case", back_populates="documents")
