from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from models.models import Base

DATABASE_URL = "postgresql://user:password@localhost/your_database"

engine = create_engine(DATABASE_URL, echo=True)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)

def init_db():
    """Creates all tables."""
    Base.metadata.create_all(bind=engine)

def get_db():
    """Dependency-style generator for DB sessions."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
