"""Database configuration and session management (SQLite via SQLAlchemy)."""

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# SQLite file lives inside the platform folder so the whole app is portable.
DATABASE_URL = "sqlite:///./monitor/cpcs_platform.db"

engine = create_engine(
    DATABASE_URL,
    connect_args={"check_same_thread": False},  # needed by SQLite + FastAPI
    pool_pre_ping=True,
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def get_db():
    """Yield a SQLAlchemy session (FastAPI dependency)."""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
