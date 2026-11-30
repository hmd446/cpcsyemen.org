"""Pydantic schemas for request/response validation."""

from typing import List, Optional
from pydantic import BaseModel, EmailStr
from datetime import datetime


# ---------- Auth ----------
class TokenData(BaseModel):
    username: Optional[str] = None


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class UserLogin(BaseModel):
    username: str
    password: str


class UserOut(BaseModel):
    id: int
    username: str
    email: Optional[str]
    full_name: str
    role: str
    is_active: bool

    class Config:
        from_attributes = True


class UserCreate(BaseModel):
    username: str
    email: Optional[EmailStr] = None
    password: str
    full_name: str
    role: str = "viewer"


# ---------- Incidents ----------
class IncidentBase(BaseModel):
    title: str
    description: Optional[str] = None
    violence_type: Optional[str] = None
    source_platform: Optional[str] = None
    keywords: Optional[List[str]] = []
    severity: Optional[str] = None
    location_governorate: Optional[str] = None
    location_city: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    incident_date: Optional[datetime] = None
    status: Optional[str] = "pending"
    is_duplicate: Optional[bool] = False
    is_incomplete: Optional[bool] = False
    anonymized: Optional[bool] = True
    reporter_name: Optional[str] = None
    reporter_contact: Optional[str] = None
    attachments: Optional[List[str]] = []
    notes: Optional[str] = None


class IncidentCreate(IncidentBase):
    pass


class IncidentUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    violence_type: Optional[str] = None
    source_platform: Optional[str] = None
    keywords: Optional[List[str]] = None
    severity: Optional[str] = None
    location_governorate: Optional[str] = None
    location_city: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None
    incident_date: Optional[datetime] = None
    status: Optional[str] = None
    is_duplicate: Optional[bool] = None
    is_incomplete: Optional[bool] = None
    anonymized: Optional[bool] = None
    reporter_name: Optional[str] = None
    reporter_contact: Optional[str] = None
    attachments: Optional[List[str]] = None
    notes: Optional[str] = None


class IncidentOut(IncidentBase):
    id: int
    case_number: str
    reported_date: datetime
    updated_at: Optional[datetime]
    created_by_id: Optional[int]
    updated_by_id: Optional[int]

    class Config:
        from_attributes = True


# ---------- Dashboard stats ----------
class StatOut(BaseModel):
    total: int
    pending: int
    reviewed: int
    verified: int
    resolved: int
    by_type: dict
    by_platform: dict
    recent: List[IncidentOut]
