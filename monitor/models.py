"""SQLAlchemy models for the digital monitoring platform."""

import datetime as _dt

from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    DateTime,
    ForeignKey,
    Boolean,
    Float,
    JSON,
)
from sqlalchemy.orm import relationship

from database import Base


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, index=True, nullable=False)
    email = Column(String(120), unique=True, index=True, nullable=True)
    password_hash = Column(String(255), nullable=False)
    full_name = Column(String(150), nullable=False)
    role = Column(String(30), nullable=False, default="viewer")  # admin, data_entry, reviewer, viewer
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=_dt.datetime.utcnow)

    incidents_created = relationship("Incident", foreign_keys="Incident.created_by_id", back_populates="creator")
    incidents_updated = relationship("Incident", foreign_keys="Incident.updated_by_id", back_populates="updater")
    audit_logs = relationship("AuditLog", back_populates="user")


class Incident(Base):
    __tablename__ = "incidents"

    id = Column(Integer, primary_key=True, index=True)
    case_number = Column(String(20), unique=True, index=True, nullable=False)
    title = Column(String(200), nullable=False)
    description = Column(Text, nullable=True)

    # Classification
    violence_type = Column(String(100), nullable=True)          # e.g. hate speech, harassment, doxxing, threats
    source_platform = Column(String(100), nullable=True)        # facebook, twitter/x, local media, etc.
    keywords = Column(JSON, nullable=True)                      # list of keywords
    severity = Column(String(20), nullable=True)                # low, medium, high, critical

    # Location (for the map)
    location_governorate = Column(String(100), nullable=True)   # e.g. Taiz
    location_city = Column(String(100), nullable=True)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)

    # Timestamps
    incident_date = Column(DateTime, nullable=True)             # when the digital violence occurred
    reported_date = Column(DateTime, default=_dt.datetime.utcnow)

    # Workflow / status
    status = Column(String(30), nullable=False, default="pending")  # pending, reviewed, verified, resolved, archived
    is_duplicate = Column(Boolean, default=False)
    is_incomplete = Column(Boolean, default=False)
    anonymized = Column(Boolean, default=True)                  # protect victim identity

    # Reporter (optional, kept confidential)
    reporter_name = Column(String(150), nullable=True)
    reporter_contact = Column(String(200), nullable=True)       # stored obfuscated / access-controlled

    attachments = Column(JSON, nullable=True)                   # list of file references / notes
    notes = Column(Text, nullable=True)                         # internal moderator notes

    created_by_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    updated_by_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    updated_at = Column(DateTime, default=_dt.datetime.utcnow, onupdate=_dt.datetime.utcnow)

    creator = relationship("User", foreign_keys=[created_by_id], back_populates="incidents_created")
    updater = relationship("User", foreign_keys=[updated_by_id], back_populates="incidents_updated")


class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    action = Column(String(100), nullable=False)                # create, update, delete, login, export
    table_name = Column(String(50), nullable=False)
    record_id = Column(Integer, nullable=True)
    details = Column(Text, nullable=True)
    created_at = Column(DateTime, default=_dt.datetime.utcnow)

    user = relationship("User", back_populates="audit_logs")


class Setting(Base):
    __tablename__ = "settings"

    key = Column(String(100), primary_key=True)
    value = Column(Text, nullable=True)
    updated_at = Column(DateTime, default=_dt.datetime.utcnow, onupdate=_dt.datetime.utcnow)
